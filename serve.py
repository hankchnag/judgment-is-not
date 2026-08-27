import http.server
import socketserver
import socket
import os

PORT = 8080
DIRECTORY = 'c:/dev/judgment-is-not'

def get_ip():
    s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
    try:
        # doesn't even have to be reachable
        s.connect(('10.255.255.255', 1))
        IP = s.getsockname()[0]
    except Exception:
        IP = '127.0.0.1'
    finally:
        s.close()
    return IP

class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=DIRECTORY, **kwargs)

ip = get_ip()
print("=" * 60)
print(f"  📱 iPhone / 手機專用本地伺服器已啟動！")
print(f"  請確保 iPhone 與電腦連上同一個 Wi-Fi 網絡，")
print(f"  並在 iPhone Safari 網址列直接輸入下方網址：")
print(f"")
print(f"  👉 http://{ip}:{PORT}")
print(f"")
print(f"  （在電腦瀏覽器亦可直接打開：http://localhost:{PORT}）")
print("=" * 60)

with socketserver.TCPServer(("", PORT), Handler) as httpd:
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\n伺服器已關閉。")
