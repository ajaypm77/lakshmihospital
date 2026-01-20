import os
import django
from django.conf import settings
from django.urls import get_resolver

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'projectmercury.settings')
django.setup()

def list_urls(lis, acc=None):
    if acc is None:
        acc = []
    if not lis:
        return
    l = lis[0]
    if hasattr(l, 'url_patterns'):
        list_urls(l.url_patterns, acc + [str(l.pattern)])
    else:
        print(''.join(acc) + str(l.pattern))
    if len(lis) > 1:
        list_urls(lis[1:], acc)

resolver = get_resolver()
print("Available URLs:")
for pattern in resolver.url_patterns:
    if hasattr(pattern, 'url_patterns'):
        print(f"Including: {pattern.pattern}")
        for sub in pattern.url_patterns:
            print(f"  - {sub.pattern} -> {sub.name if hasattr(sub, 'name') else 'No Name'}")
    else:
        print(f"{pattern.pattern} -> {pattern.name}")
