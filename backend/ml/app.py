from flask import Flask,jsonify
import pandas as pd
from sklearn.linear_model import LinearRegression
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

@app.route("/predict")
def predict():

 data = pd.read_csv("../donations.csv")

 X = data[['day']]
 y = data['quantity']

 model = LinearRegression()
 model.fit(X,y)

 future = [[len(data)+1]]
 prediction = model.predict(future)

 return jsonify({
  "predicted_meals": round(prediction[0],2)
 })

if __name__=="__main__":
 app.run(port=7000)
