"""Run locally with YS_ADMIN_USER and YS_ADMIN_PASSWORD environment variables."""
import os
from operations import Service
from pathlib import Path
username=os.environ['YS_ADMIN_USER'];password=os.environ['YS_ADMIN_PASSWORD']
service=Service(Path(os.environ.get('YS_OPERATIONS_DB',str(Path(__file__).resolve().parent/'operations.sqlite3'))))
service.create_user(username,password,'admin')
print('Admin created; remove secrets from shell history and environment.')
