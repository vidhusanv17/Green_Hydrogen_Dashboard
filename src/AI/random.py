import pandas as pd
from sklearn.ensemble import RandomForestRegressor
from sklearn.model_selection import train_test_split
from sklearn.metrics import mean_squared_error, r2_score
import joblib

generation_df = pd.read_csv("Plant_1_Generation_Data.csv")
weather_df = pd.read_csv("Plant_1_Weather_Sensor_Data.csv")

generation_df["DATE_TIME"] = pd.to_datetime(generation_df["DATE_TIME"])
weather_df["DATE_TIME"] = pd.to_datetime(weather_df["DATE_TIME"])

df = pd.merge(
    generation_df,
    weather_df,
    on=["DATE_TIME", "PLANT_ID"],
    how="inner"
)

df = df.dropna()

X = df[
    [
        "IRRADIATION",
        "AMBIENT_TEMPERATURE",
        "MODULE_TEMPERATURE",
        "DC_POWER",
    ]
]

df["hydrogen_output"] = (df["DC_POWER"] / 1000) / 33.3

y = df["hydrogen_output"]

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

model = RandomForestRegressor(
    n_estimators=200,
    max_depth=12,
    random_state=42
)

model.fit(X_train, y_train)

predictions = model.predict(X_test)

mse = mean_squared_error(y_test, predictions)
r2 = r2_score(y_test, predictions)

print("Model Performance:")
print("MSE:", mse)
print("R2 Score:", r2)

joblib.dump(model, "solar_hydrogen_rf_model.pkl")

print("Model saved successfully!")