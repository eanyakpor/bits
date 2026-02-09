from flask import Flask, jsonify
from dotenv import load_dotenv
import os


#print('hello are you reaching here?')
load_dotenv()

app = Flask(__name__)

@app.get("/health")
def health():
    #print('hello are you reaching here?')
    return jsonify({"status": "ok"})

if __name__ == "__main__":
    app.run(debug=True, port=5000)
