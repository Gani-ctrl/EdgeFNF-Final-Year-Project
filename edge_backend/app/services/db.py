from pymongo import MongoClient

client = MongoClient(
    "mongodb+srv://ganesh:ganesh123@edgefnf.ley4czh.mongodb.net/edgefnf_db?retryWrites=true&w=majority"
)

db = client["edgefnf_db"]

users_collection = db["users"]
logs_collection = db["logs"]