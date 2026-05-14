@
$path = "c:\xampp1\htdocs\SeaSide\lost&found.html"
$lines = Get-Content $path
$newLines = @()
$skip = $false
foreach ($line in $lines) {
    if ($line -match "<!-- PAGE HEADER -->") {
        $skip = $true
        $newLines += "<!-- HERO -->"
        $newLines += "<section class=`"hero`">"
        $newLines += "  <div class=`"float-bubble`" style=`"width:120px;height:120px;top:30%;left:5%;animation-delay:0s`"></div>"
        $newLines += "  <div class=`"float-bubble`" style=`"width:70px;height:70px;top:60%;left:12%;animation-delay:2s`"></div>"
        $newLines += "  <div class=`"float-bubble`" style=`"width:90px;height:90px;top:20%;right:20%;animation-delay:4s`"></div>"
        $newLines += "  <div class=`"sun`"></div>"
        $newLines += "  <div class=`"hero-content`">"
        $newLines += "    <div class=`"hero-badge`">?? Lost &amp; Found</div>"
        $newLines += "    <h1 class=`"hero-title`">Did You Leave Something<br><em>Behind?</em></h1>"
        $newLines += "    <p class=`"hero-subtitle`">Our team carefully stores all found items. Report a lost item or browse our current found items registry below.</p>"
        $newLines += "  </div>"
        $newLines += "  <div class=`"hero-ocean`">"
        $newLines += "    <svg viewBox=`"0 0 1440 260`" preserveAspectRatio=`"none`" fill=`"none`" xmlns=`"http://www.w3.org/2000/svg`">"
        $newLines += "    </svg>"
        $newLines += "  </div>"
        $newLines += "</section>"
        continue
    }
    if ($skip) {
        if ($line -match "</div>") {
            $skip = $false
        }
        continue
    }
    
    if ($line -match "</style>") {
        $cssLines = Get-Content "c:\xampp1\htdocs\SeaSide\index.html" | Select-Object -Skip 240 -First 1239
        foreach ($c in $cssLines) { $newLines += $c }
    }
    $newLines += $line
}
Set-Content $path -Value $newLines -Encoding UTF8
@
