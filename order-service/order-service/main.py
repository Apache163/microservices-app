from fastapi import FastAPI
import requests
import os
import pika
import json

app = FastAPI()

SERVICE_NAME = os.getenv("SERVICE_NAME", "order-service")
SERVICE_URL = os.getenv("SERVICE_URL", "http://order-service:6000")
DISCOVERY_URL = os.getenv("DISCOVERY_URL", "http://discovery:4000/register")
RABBITMQ_HOST = os.getenv("RABBITMQ_HOST", "rabbitmq")

# ---------------------------
# RabbitMQ connection
# ---------------------------
def get_rabbitmq_channel():
    credentials = pika.PlainCredentials('user', 'password')

    # Попробуем подключиться 10 раз
    for attempt in range(10):
        try:
            connection = pika.BlockingConnection(
                pika.ConnectionParameters(
                    host=RABBITMQ_HOST,
                    credentials=credentials,
                    heartbeat=0
                )
            )
            channel = connection.channel()
            channel.queue_declare(queue="orders")
            return connection, channel

        except Exception as e:
            print(f"[RabbitMQ] Not ready, retry {attempt + 1}/10: {e}")
    
    raise Exception("Failed to connect to RabbitMQ after 10 retries")




# ---------------------------
# Register service in Discovery
# ---------------------------
def register_in_discovery():
    try:
        requests.post(
            DISCOVERY_URL,
            json={"name": SERVICE_NAME, "url": SERVICE_URL},
            timeout=3
        )
        print("Order Service registered in Discovery")
    except Exception as e:
        print("Failed to register in Discovery:", e)


@app.on_event("startup")
def startup_event():
    register_in_discovery()


# ---------------------------
# API endpoints
# ---------------------------
@app.post("/orders")
def create_order(order: dict):
    connection, channel = get_rabbitmq_channel()
    channel.basic_publish(
        exchange="",
        routing_key="orders",
        body=json.dumps(order)
    )
    connection.close()
    return {"status": "order_sent", "order": order}


@app.get("/orders/{order_id}")
def get_order(order_id: int):
    return {"order_id": order_id, "status": "mock_data"}
