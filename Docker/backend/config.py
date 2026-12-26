
import os
from dotenv import load_dotenv

load_dotenv()

class Setting:
    origins = os.getenv(
        "ORIGINS",
        "http://localhost:5173"
    ).split(",")

    SECRET_KEY = os.getenv("SECRET_KEY")
    DB_URL = os.getenv("DATABASE_URL")


settings = Setting()
