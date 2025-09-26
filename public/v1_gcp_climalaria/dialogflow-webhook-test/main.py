# test-main.py
def dialogflow_webhook(request):
    headers = {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type',
        'Access-Control-Max-Age': '3600'
    }
    
    if request.method == 'OPTIONS':
        return ('', 204, headers)
    
    try:
        return ({'message': 'Test successful', 'status': 'ok'}, 200, headers)
    except Exception as e:
        return ({'error': str(e)}, 500, headers)