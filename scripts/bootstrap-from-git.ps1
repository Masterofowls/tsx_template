param(
  [Parameter(Mandatory = $true)]
  [string]$RepoUrl,

  [Parameter(Mandatory = $true)]
  [string]$ProjectName,

  [ValidateSet("frontend", "fullstack")]
  [string]$Template = "frontend",

  [switch]$Install,

  [string]$Branch = "main"
)

$argsList = @(
  ".\scripts\bootstrap-from-git.mjs",
  $RepoUrl,
  $ProjectName,
  $Template,
  "--branch",
  $Branch
)

if ($Install) {
  $argsList += "--install"
}

node $argsList
