package main
import("fmt";"os";"os/exec";"path/filepath";"strings";"encoding/base64";"unicode/utf16";"encoding/binary";"net/url")
var site string
func main(){u,e:=url.Parse(site);if e!=nil||u.Scheme!="https"||!strings.HasSuffix(u.Hostname(),".github.io")||u.User!=nil||u.Port()!=""||strings.ContainsAny(site,"'\r\n") {fmt.Println("Invalid deployment URL");return}; origin:="https://"+u.Hostname(); script:=strings.ReplaceAll(setup,"SITE_PLACEHOLDER",site);script=strings.ReplaceAll(script,"ORIGIN_PLACEHOLDER",origin); if len(os.Args)>1&&os.Args[1]=="--start"{script=strings.ReplaceAll(start,"ORIGIN_PLACEHOLDER",origin)}else{exe,_:=os.Executable();script=strings.ReplaceAll(script,"EXE_PLACEHOLDER",strings.ReplaceAll(filepath.Clean(exe),"'","''"))}; units:=utf16.Encode([]rune(script));b:=make([]byte,len(units)*2);for i,v:=range units{binary.LittleEndian.PutUint16(b[i*2:],v)}; c:=exec.Command("powershell.exe","-NoProfile","-EncodedCommand",base64.StdEncoding.EncodeToString(b));c.Stdout=os.Stdout;c.Stderr=os.Stderr;c.Stdin=os.Stdin;if err:=c.Run();err!=nil{fmt.Println(err)};if len(os.Args)==1{fmt.Println("Press Enter to close.");fmt.Scanln()}}
const start=`$ErrorActionPreference='Stop'
$env:OLLAMA_HOST='127.0.0.1:11434'; $env:OLLAMA_ORIGINS='ORIGIN_PLACEHOLDER'
try { $null=Invoke-RestMethod 'http://127.0.0.1:11434/api/version' -TimeoutSec 2; exit 0 } catch {}
$exe=Join-Path $env:LOCALAPPDATA 'Programs\Ollama\ollama.exe'
if (!(Test-Path $exe)) { $exe=(Get-Command ollama.exe -ErrorAction Stop).Source }
Start-Process $exe -ArgumentList 'serve' -WindowStyle Hidden
`
const setup=`$ErrorActionPreference='Stop'
try {
Write-Host 'DG Verify - one-time local AI setup'
if ((Read-Host 'Install Ollama if needed and allow ORIGIN_PLACEHOLDER to access local AI? (Y/N)') -ne 'Y') {exit 1}
$exe=Join-Path $env:LOCALAPPDATA 'Programs\Ollama\ollama.exe'
if (!(Test-Path $exe)) { $cmd=Get-Command ollama.exe -ErrorAction SilentlyContinue; if ($cmd) {$exe=$cmd.Source} }
if (!(Test-Path $exe)) {
$tmp=Join-Path $env:TEMP ('OllamaSetup-'+[Guid]::NewGuid()+'.exe')
Invoke-WebRequest 'https://ollama.com/download/OllamaSetup.exe' -OutFile $tmp
$sig=Get-AuthenticodeSignature $tmp
if ($sig.Status -ne 'Valid' -or $sig.SignerCertificate.Subject -notmatch 'Ollama') {throw 'Official installer signature not verified. Contact IT.'}
$p=Start-Process $tmp -Wait -PassThru; if ($p.ExitCode -ne 0) {throw 'Ollama installation failed'}; Remove-Item $tmp
}
if (!(Test-Path $exe)) {throw 'Ollama executable not found'}
[Environment]::SetEnvironmentVariable('OLLAMA_HOST','127.0.0.1:11434','User')
[Environment]::SetEnvironmentVariable('OLLAMA_ORIGINS','ORIGIN_PLACEHOLDER','User')
$env:OLLAMA_HOST='127.0.0.1:11434';$env:OLLAMA_ORIGINS='ORIGIN_PLACEHOLDER'
Get-Process -ErrorAction SilentlyContinue | Where-Object {$_.ProcessName -in @('ollama','ollama app')} | Stop-Process -Force
Start-Sleep 2
Start-Process $exe -ArgumentList 'serve' -WindowStyle Hidden
$ready=$false
for($i=0;$i -lt 30;$i++){try {$null=Invoke-RestMethod 'http://127.0.0.1:11434/api/version' -TimeoutSec 2;$ready=$true;break}catch{Start-Sleep 1}}
if (!$ready){throw 'Ollama did not start'}
$dir=Join-Path $env:LOCALAPPDATA 'DGVerify'; New-Item -ItemType Directory -Force $dir | Out-Null
$target=Join-Path $dir 'DG-Verify-Setup.exe'; if ('EXE_PLACEHOLDER' -ne $target){Copy-Item -LiteralPath 'EXE_PLACEHOLDER' -Destination $target -Force}
$w=New-Object -ComObject WScript.Shell
$s=$w.CreateShortcut((Join-Path ([Environment]::GetFolderPath('Startup')) 'DG Verify Local AI.lnk'));$s.TargetPath=$target;$s.Arguments='--start';$s.WindowStyle=7;$s.Save()
Set-Content -Path (Join-Path ([Environment]::GetFolderPath('Desktop')) 'DG Verify.url') -Value @('[InternetShortcut]','URL=SITE_PLACEHOLDER') -Encoding ASCII
Write-Host 'Setup complete. Allow browser local network access if requested.';Start-Process 'SITE_PLACEHOLDER'
}catch{Write-Host $_.Exception.Message;exit 1}
`
