export interface PythonRunResult {
  stdout: string;
  stderr: string;
  plots: string[];
  error?: string;
}

interface PyodideInstance {
  loadPackage: (packages: string | string[]) => Promise<void>;
  runPythonAsync: (code: string) => Promise<unknown>;
  globals: {
    get: (name: string) => unknown;
    set: (name: string, value: unknown) => void;
  };
  FS: {
    writeFile: (path: string, data: string, opts?: { encoding: string }) => void;
    analyzePath: (path: string) => { exists: boolean };
  };
}

declare global {
  interface Window {
    loadPyodide?: (config: { indexURL: string }) => Promise<PyodideInstance>;
  }
}

const PYODIDE_INDEX_URL = 'https://cdn.jsdelivr.net/pyodide/v0.27.5/full/';
const PYODIDE_SCRIPT_URL = `${PYODIDE_INDEX_URL}pyodide.js`;

let pyodidePromise: Promise<PyodideInstance> | null = null;
const loadedPackages = new Set<string>();
let executionQueue: Promise<unknown> = Promise.resolve();

function loadScriptOnce(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    if (window.loadPyodide) {
      resolve();
      return;
    }
    const existing = document.querySelector(`script[src="${src}"]`) as HTMLScriptElement | null;
    if (existing) {
      existing.addEventListener('load', () => resolve(), { once: true });
      existing.addEventListener('error', () => reject(new Error('Could not load Python runtime script.')), {
        once: true,
      });
      return;
    }
    const script = document.createElement('script');
    script.src = src;
    script.async = true;
    script.crossOrigin = 'anonymous';
    script.onload = () => resolve();
    script.onerror = () => reject(new Error('Could not load Python runtime. Check your connection for first-time load.'));
    document.head.appendChild(script);
  });
}

export async function getPyodideInstance(): Promise<PyodideInstance> {
  if (!pyodidePromise) {
    pyodidePromise = (async () => {
      await loadScriptOnce(PYODIDE_SCRIPT_URL);
      if (!window.loadPyodide) {
        throw new Error('Python runtime did not initialize.');
      }
      const pyodide = await window.loadPyodide({ indexURL: PYODIDE_INDEX_URL });
      return pyodide;
    })().catch((err) => {
      pyodidePromise = null;
      throw err;
    });
  }
  return pyodidePromise;
}

export function isPyodideReady(): boolean {
  return pyodidePromise !== null && loadedPackages.size >= 0 && typeof window.loadPyodide === 'function';
}

function detectNeededPackages(
  code: string,
  explicitPackages?: ('numpy' | 'pandas' | 'matplotlib')[]
): ('numpy' | 'pandas' | 'matplotlib')[] {
  const needed = new Set<'numpy' | 'pandas' | 'matplotlib'>(explicitPackages ?? []);
  if (/\bnumpy\b|\bnp\b/.test(code)) needed.add('numpy');
  if (/\bpandas\b|\bpd\b/.test(code)) needed.add('pandas');
  if (/\bmatplotlib\b|\bplt\b/.test(code)) needed.add('matplotlib');
  return Array.from(needed);
}

export async function runPythonCode(
  code: string,
  options?: {
    inputs?: string[];
    packages?: ('numpy' | 'pandas' | 'matplotlib')[];
    seedFiles?: Record<string, string>;
  }
): Promise<PythonRunResult> {
  const task = async (): Promise<PythonRunResult> => {
    try {
      const pyodide = await getPyodideInstance();

      const neededPackages = detectNeededPackages(code, options?.packages);
      const toLoad = neededPackages.filter((pkg) => !loadedPackages.has(pkg));
      if (toLoad.length > 0) {
        await pyodide.loadPackage(toLoad);
        toLoad.forEach((pkg) => loadedPackages.add(pkg));
      }

      if (options?.seedFiles) {
        for (const [filename, content] of Object.entries(options.seedFiles)) {
          pyodide.FS.writeFile(filename, content, { encoding: 'utf8' });
        }
      }

      const inputList = JSON.stringify(options?.inputs ?? []);
      const hasMatplotlib = neededPackages.includes('matplotlib');

      const preamble = `
import sys, io, builtins, json

_stdout_buf = io.StringIO()
_stderr_buf = io.StringIO()
sys.stdout = _stdout_buf
sys.stderr = _stderr_buf

_input_queue = json.loads(${JSON.stringify(inputList)})
_input_idx = 0

def _custom_input(prompt=""):
    global _input_idx
    if prompt:
        print(prompt, end="")
    if _input_idx < len(_input_queue):
        val = str(_input_queue[_input_idx])
        _input_idx += 1
    else:
        val = "0"
    print(val)
    return val

builtins.input = _custom_input
__captured_plots__ = []
`;

      const mplPreamble = hasMatplotlib
        ? `
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import base64

plt.close("all")

def _custom_show(*args, **kwargs):
    for fig_num in plt.get_fignums():
        fig = plt.figure(fig_num)
        buf = io.BytesIO()
        fig.savefig(buf, format="png", dpi=130, bbox_inches="tight", facecolor="#EAEBEC")
        buf.seek(0)
        __captured_plots__.append(base64.b64encode(buf.read()).decode("ascii"))
    plt.close("all")

plt.show = _custom_show
`
        : '';

      await pyodide.runPythonAsync(preamble + mplPreamble);

      let runtimeError: string | undefined;
      try {
        await pyodide.runPythonAsync(code);
        if (hasMatplotlib) {
          await pyodide.runPythonAsync(`
if plt.get_fignums():
    _custom_show()
`);
        }
      } catch (err) {
        runtimeError = err instanceof Error ? err.message : String(err);
      }

      const stdout = String((await pyodide.runPythonAsync('_stdout_buf.getvalue()')) ?? '');
      const stderr = String((await pyodide.runPythonAsync('_stderr_buf.getvalue()')) ?? '');
      const plotsJson = String((await pyodide.runPythonAsync('json.dumps(__captured_plots__)')) ?? '[]');
      const plots: string[] = JSON.parse(plotsJson);

      return {
        stdout: stdout.trimEnd(),
        stderr: stderr.trimEnd(),
        plots,
        error: runtimeError,
      };
    } catch (err) {
      return {
        stdout: '',
        stderr: '',
        plots: [],
        error: err instanceof Error ? err.message : String(err),
      };
    }
  };

  const next = executionQueue.then(task, task);
  executionQueue = next.then(
    () => undefined,
    () => undefined
  );
  return next;
}
