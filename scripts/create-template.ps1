param(
  [Parameter(Mandatory = $true)]
  [string]$ProjectName,

  [ValidateSet("frontend", "fullstack")]
  [string]$Template = "frontend",

  [switch]$Install
)

$argsList = @(
  ".\bin\create-adaptive-react-template.mjs",
  $ProjectName,
  "--template",
  $Template,
  "--yes"
)

if ($Install) {
  $argsList += "--install"
}

node $argsList
