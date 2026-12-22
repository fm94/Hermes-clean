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

set "NEED_BUILD=0"
node "%ROOT%\scripts\desktop-build-status.cjs" "%ROOT%" >nul 2>nul
if errorlevel 1 set "NEED_BUILD=1"

if "%NEED_BUILD%"=="1" (
  echo Rebuilding Hermes Desktop for the current checkout ^(one-time after updates^)...
  if not exist "%ROOT%\apps\desktop\node_modules\electron" (
    pushd "%ROOT%"
    call pnpm install --frozen-lockfile
    if errorlevel 1 exit /b 1
    popd
  )
  pushd "%ROOT%\apps\desktop"
  call pnpm run build
  if errorlevel 1 (
    echo Desktop build failed. Run "cd apps\desktop ^&^& pnpm run build" to see the full output.
    popd
    exit /b 1
  )
  popd
)

pushd "%ROOT%\apps\desktop"
call node_modules\.bin\electron.cmd .
popd
