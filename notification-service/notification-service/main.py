import pika
import os
import time
import requests

SERVICE_NAME = os.getenv("SERVICE_NAME", "notification-service")
SERVICE_URL = os.getenv("SERVICE_URL", "http://notification-service:7000")
DISCOVERY_URL = os.getenv("DISCOVERY_URL", "http://discovery:4000/register")

RABBITMQ_HOST = os.getenv("RABBITMQ_HOST", "rabbitmq")


def register_in_discovery():
    """Register service in Discovery (one-time, no server needed)."""
    try:
        requests.post(
            DISCOVERY_URL,
            json={"name": SERVICE_NAME, "url": SERVICE_URL},
            timeout=3
        )
        print("Notification Service registered in Discovery")
    except Exception as e:
        print("Failed to register in Discovery:", e)


def start_consumer():
    """Connect to RabbitMQ and start consuming messages."""
    credentials = pika.PlainCredentials("user", "password")

    # Retry system – wait until RabbitMQ is ready
    for attempt in range(10):
        try:
            connection = pika.BlockingConnection(
                pika.ConnectionParameters(
                    host=RABBITMQ_HOST,
                    credentials=credentials
                )
            )
            channel = connection.channel()
            channel.queue_declare(queue="orders")

            print("Notification Service is listening for messages...", flush=True)

            # Callback for processing messages
            def callback(ch, method, properties, body):
                print(f"[NotificationService] New order received: {body.decode()}", flush=True)

            channel.basic_consume(
                queue="orders",
                on_message_callback=callback,
                auto_ack=True
            )

            channel.start_consuming()
            return

        except Exception as e:
            print(f"RabbitMQ not ready, retry {attempt+1}/10: {e}")
            time.sleep(2)

    raise Exception("Could not connect to RabbitMQ")


if __name__ == "__main__":
    register_in_discovery()
    start_consumer()
