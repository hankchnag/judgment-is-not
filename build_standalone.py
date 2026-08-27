import os, re

root_dir = 'c:/dev/judgment-is-not'

with open(os.path.join(root_dir, 'index.html'), 'r', encoding='utf-8') as f:
    html = f.read()

with open(os.path.join(root_dir, 'css/tokens.css'), 'r', encoding='utf-8') as f:
    tokens_css = f.read()

with open(os.path.join(root_dir, 'css/main.css'), 'r', encoding='utf-8') as f:
    main_css = f.read()

with open(os.path.join(root_dir, 'js/vendor/gsap.min.js'), 'r', encoding='utf-8') as f:
    gsap_js = f.read()

with open(os.path.join(root_dir, 'js/vendor/ScrollTrigger.min.js'), 'r', encoding='utf-8') as f:
    scroll_trigger_js = f.read()

with open(os.path.join(root_dir, 'js/vendor/ScrollToPlugin.min.js'), 'r', encoding='utf-8') as f:
    scroll_to_js = f.read()

with open(os.path.join(root_dir, 'js/storage.js'), 'r', encoding='utf-8') as f:
    storage_js = f.read()

with open(os.path.join(root_dir, 'js/fallback-data.js'), 'r', encoding='utf-8') as f:
    fallback_js = f.read()

with open(os.path.join(root_dir, 'js/similarity.js'), 'r', encoding='utf-8') as f:
    similarity_js = f.read()

with open(os.path.join(root_dir, 'js/app.js'), 'r', encoding='utf-8') as f:
    app_js = f.read()

# Combine CSS (remove duplicate @import url('./tokens.css'))
main_css_clean = main_css.replace("@import url('./tokens.css');", "")
combined_css = f"{tokens_css}\n\n{main_css_clean}"

# Replace <link rel="stylesheet" ...> with inline <style>
html = re.sub(r'<link rel="stylesheet" href="css/tokens\.css"[^>]*>', '', html)
html = re.sub(r'<link rel="stylesheet" href="css/main\.css"[^>]*>', lambda m: f'<style>\n{combined_css}\n</style>', html)

# Replace all script tags with complete standalone inline bundle
scripts_bundled = f"""
  <script>
  /* GSAP Core */
  {gsap_js}
  </script>
  <script>
  /* ScrollTrigger */
  {scroll_trigger_js}
  </script>
  <script>
  /* ScrollToPlugin */
  {scroll_to_js}
  </script>
  <script>
  /* Storage Engine */
  {storage_js}
  </script>
  <script>
  /* Fallback Data */
  {fallback_js}
  </script>
  <script>
  /* Similarity Engine */
  {similarity_js}
  </script>
  <script>
  /* App Controller */
  {app_js}
  </script>
"""

# Replace any block of script tags at the bottom
html = re.sub(
    r'<script src="js/[^"]+"></script>(\s*<script src="js/[^"]+"></script>)*',
    lambda m: scripts_bundled,
    html
)

standalone_path = os.path.join(root_dir, 'judgment-is-not-standalone.html')
index_path = os.path.join(root_dir, 'index.html')

with open(standalone_path, 'w', encoding='utf-8') as f:
    f.write(html)

file_size_kb = os.path.getsize(standalone_path) / 1024
print(f"Successfully generated standalone bundle: {standalone_path}")
print(f"Standalone file size: {file_size_kb:.2f} KB")
