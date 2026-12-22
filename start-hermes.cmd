@echo off
setlocal
set "ROOT=%~dp0"
if "%ROOT:~-1%"=="\" set "ROOT=%ROOT:~0,-1%"
set "HERMES_DESKTOP_HERMES_ROOT=%ROOT%"
set "HERMES_DESKTOP_PYTHON=%ROOT%\.venv\Scripts\python.exe"

if not exist "%HERMES_DESKTOP_PYTHON%" (
  echo Python environment not found at .venv\Scripts\python.exe
  echo Create it from the repo root first:
  echo   uv venv .venv --python 3.14
  echo   uv pip install --python .venv\Scripts\python.exe -e .
  exit /b 1
)

if not exist "%ROOT%\apps\desktop\dist\electron-main.mjs" (
  echo Desktop build not found; installing/building once...
  pushd "%ROOT%"
  call pnpm install --frozen-lockfile
  if errorlevel 1 exit /b 1
  pushd "%ROOT%\apps\desktop"
  call pnpm run build
  if errorlevel 1 exit /b 1
  popd
  popd
)

pushd "%ROOT%\apps\desktop"
call node_modules\.bin\electron.cmd .
popd
