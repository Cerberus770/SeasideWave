import re
import sys

def main():
    try:
        with open('C:/xampp1/htdocs/SeaSide/staff.html', 'r', encoding='utf-8') as f:
            staff = f.read()
            
        with open('C:/xampp1/htdocs/SeaSide/admin.html', 'r', encoding='utf-8') as f:
            admin = f.read()
            
        # 1. Update Navigation
        nav_item = """      <div class="nav-item" onclick="showView('announcements')">
        <span class="nav-item-icon">📢</span>
        <span>Announcements</span>
      </div>\n"""
        
        if "onclick=\"showView('announcements')\"" not in admin:
            admin = re.sub(
                r'(<div class="nav-item" onclick="showView\(\'pos\'\)">)',
                nav_item + r'      \1',
                admin
            )
            
        # 2. Extract and Inject View HTML
        view_match = re.search(r'(<div class="view" id="view-announcements" style="display:none">.*?)<div class="view" id="view-pos"', staff, re.DOTALL)
        if view_match:
            view_html = view_match.group(1)
            
            # Remove any existing announcements view
            admin = re.sub(r'<div class="view" id="view-announcements" style="display:none">.*?</div>\n\s*<div class="view" id="view-pos"', '<div class="view" id="view-pos"', admin, flags=re.DOTALL)
            
            admin = re.sub(
                r'(<div class="view" id="view-pos")',
                view_html + r'    \1',
                admin
            )
            
        # 3. Extract and Inject CSS
        css_match = re.search(r'(\/\* Announcements Tab \*\/.*?)\/\* LF Stats Header \*\/', staff, re.DOTALL)
        if css_match:
            css_html = css_match.group(1)
            # Find </style> in admin and inject before it
            if "/* Announcements Tab */" not in admin:
                admin = re.sub(
                    r'(</style>)',
                    css_html + r'\n  \1',
                    admin
                )
                
        # 4. Extract and inject JS arrays
        js_arrays_match = re.search(r'(// ─── ANNOUNCEMENTS ───────────────────────────────────────────────────────────.*?)(?:// ─── LOST & FOUND)', staff, re.DOTALL)
        if js_arrays_match:
            js_arrays = js_arrays_match.group(1)
            if "// ─── ANNOUNCEMENTS" not in admin:
                # Put it before // Staff accounts data
                admin = re.sub(
                    r'(// Staff accounts data)',
                    js_arrays + r'\n\1',
                    admin
                )
                
        # 5. Extract and inject JS functions
        js_funcs_match = re.search(r'(function switchAnnTab\(tab\).*?)(?:// ─── LOST & FOUND FUNCTIONS)', staff, re.DOTALL)
        if js_funcs_match:
            js_funcs = js_funcs_match.group(1)
            if "function switchAnnTab(tab)" not in admin:
                # Put it before function updateAnalytics
                admin = re.sub(
                    r'(// Analytics functions)',
                    "// Announcements Functions \n" + js_funcs + r'\n\1',
                    admin
                )
                
        # 6. Patch showView to render announcements
        if "if(view==='announcements')" not in admin:
            admin = re.sub(
                r"(if\(view==='pos'\)\{initPOS\(\);showPosTab\('cashier'\);\})",
                r"\1\n  if(view==='announcements'){renderAnnouncements();renderAnnPreview();}",
                admin
            )

        with open('C:/xampp1/htdocs/SeaSide/admin.html', 'w', encoding='utf-8') as f:
            f.write(admin)
            
        print("Successfully patched admin.html with Announcements!")
    except Exception as e:
        print("Error:", e)

if __name__ == '__main__':
    main()
