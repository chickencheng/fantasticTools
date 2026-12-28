"""Build the offline VSIX from an explicit list of distributable files."""
import json
from pathlib import Path
from xml.sax.saxutils import escape
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

root = Path(__file__).resolve().parent
package = json.loads((root / "package.json").read_text("utf-8"))
version = package["version"]
output = root.parent / f"{package['displayName']}-{version}.vsix"
manifest = f"""<PackageManifest Version="2.0.0" xmlns="http://schemas.microsoft.com/developer/vsx-schema/2011">
  <Metadata>
    <Identity Language="en-US" Id="{package['name']}" Version="{version}" Publisher="{package['publisher']}"/>
    <DisplayName>{escape(package['displayName'])}</DisplayName>
    <Description>{escape(package['description'])}</Description>
    <Properties><Property Id="Microsoft.VisualStudio.Code.Engine" Value="{package['engines']['vscode']}"/></Properties>
  </Metadata>
  <Installation><InstallationTarget Id="Microsoft.VisualStudio.Code"/></Installation>
  <Dependencies/>
  <Assets>
    <Asset Type="Microsoft.VisualStudio.Code.Manifest" Path="extension/package.json" Addressable="true"/>
    <Asset Type="Microsoft.VisualStudio.Services.Content.Details" Path="extension/README.md" Addressable="true"/>
    <Asset Type="Microsoft.VisualStudio.Services.Content.License" Path="extension/LICENSE" Addressable="true"/>
  </Assets>
</PackageManifest>"""
types = {"png": "image/png", "js": "application/javascript", "html": "text/html", "json": "application/json",
         "svg": "image/svg+xml", "md": "text/markdown", "vsixmanifest": "text/xml"}
content = '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">'
content += "".join(f'<Default Extension="{k}" ContentType="{v}"/>' for k, v in types.items())
content += '<Override PartName="/extension/LICENSE" ContentType="text/plain"/></Types>'
with ZipFile(output, "w") as archive:
    entries = {"[Content_Types].xml": content, "extension.vsixmanifest": manifest}
    for name in ("package.json", "README.md", "LICENSE", "extension.js", "graph.js",
                 "graph.html", "layout.js", "view.js", "outline.svg",
                 "style.js", "studio.js", "studio.html", "controls.js"):
        entries["extension/" + name] = (root / name).read_text("utf-8")
    for name, text in entries.items():
        archive.writestr(ZipInfo(name), text, compress_type=ZIP_DEFLATED)
    for image in sorted((root / "assets").glob("*.png")):
        archive.writestr(ZipInfo("extension/assets/" + image.name), image.read_bytes(),
                         compress_type=ZIP_DEFLATED)
print(output.name)
