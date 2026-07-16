import razorpay
from fastapi import APIRouter, HTTPException, Depends
from pydantic import BaseModel
from ..core.config import settings

router = APIRouter()

# Initialize Razorpay Client if keys are provided
client = None
if settings.RAZORPAY_KEY_ID and settings.RAZORPAY_KEY_SECRET:
    client = razorpay.Client(auth=(settings.RAZORPAY_KEY_ID, settings.RAZORPAY_KEY_SECRET))

class OrderCreate(BaseModel):
    amount: int
    currency: str = "INR"

@router.post("/create-order")
async def create_order(order: OrderCreate):
    """
    Create a Razorpay order.
    Amount should be in the smallest unit (e.g., paise for INR).
    """
    if not client:
        # Dummy order for testing when keys aren't set
        return {
            "id": "order_dummy_12345",
            "amount": order.amount,
            "currency": order.currency,
        }

    try:
        data = {
            "amount": order.amount,
            "currency": order.currency,
            "receipt": "receipt_order_1",
            "payment_capture": 1
        }
        razorpay_order = client.order.create(data=data)
        return razorpay_order
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

class PaymentVerification(BaseModel):
    razorpay_order_id: str
    razorpay_payment_id: str
    razorpay_signature: str

@router.post("/verify-payment")
async def verify_payment(verification: PaymentVerification):
    """
    Verify Razorpay payment signature.
    """
    if not client:
        return {"status": "success", "message": "Dummy verification successful"}
        
    try:
        client.utility.verify_payment_signature({
            'razorpay_order_id': verification.razorpay_order_id,
            'razorpay_payment_id': verification.razorpay_payment_id,
            'razorpay_signature': verification.razorpay_signature
        })
        return {"status": "success"}
    except razorpay.errors.SignatureVerificationError:
        raise HTTPException(status_code=400, detail="Signature verification failed")
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))
