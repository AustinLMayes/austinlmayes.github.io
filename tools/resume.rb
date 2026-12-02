#!/usr/bin/env ruby
require "yaml"
require "tmpdir"

root = File.expand_path("..", __dir__)
site = YAML.load_file(File.join(root, "_config.yml"))
template = File.read(File.expand_path("~/.config/job-hunt/template.html"))
body = File.read(File.join(root, "_includes/resume-body.html"))

head = template[/\A.*?<body>/m]
header = template[/<body>\s*(<h1>.*?<p class="contact">.*?<\/p>)/m, 1]
  .sub("{{EMAIL}}", site.fetch("email"))
head = head.sub("</style>", "  h3 .dates { float: right; font-weight: normal }\n</style>")
html ="#{head}\n#{header}\n#{body}\n</body>\n</html>\n"

out = File.join(root, "files/Resume.pdf")
Dir.mktmpdir do |dir|
  src = File.join(dir, "resume.html")
  File.write(src, html)
  system("node", File.expand_path("~/.config/job-hunt/render.js"), src, out, exception: true)
end
