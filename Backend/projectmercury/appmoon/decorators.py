from django.http import JsonResponse
from functools import wraps
from .utils import decode_token
from .models import reg_tbl

def jwt_required(view_func):
    @wraps(view_func)
    def wrapper(request, *args, **kwargs):
        auth_header = request.headers.get('Authorization')
        if not auth_header or not auth_header.startswith('Bearer '):
            return JsonResponse({'message': 'Authorization header missing or invalid'}, status=401)
        
        token = auth_header.split(' ')[1]
        decoded = decode_token(token)
        
        if not decoded:
            return JsonResponse({'message': 'Invalid or expired token'}, status=401)
        
        try:
            user = reg_tbl.objects.get(id=decoded['user_id'])
            request.user_obj = user # Attach user to request
        except reg_tbl.DoesNotExist:
             return JsonResponse({'message': 'User not found'}, status=401)
             
        return view_func(request, *args, **kwargs)
    return wrapper
