from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from typing import Any
from fastapi.security import OAuth2PasswordRequestForm
from ..database import get_db
from ..models import User
from ..schemas import Token
from ..core.security import verify_password, create_access_token

router = APIRouter()

@router.post("/login/access-token", response_model=Token)
async def login_access_token(
    db: AsyncSession = Depends(get_db), form_data: OAuth2PasswordRequestForm = Depends()
) -> Any:
    """
    OAuth2 compatible token login, get an access token for future requests
    """
    stmt = select(User).where(User.email == form_data.username)
    result = await db.execute(stmt)
    user = result.scalars().first()
    
    if not user or not verify_password(form_data.password, user.hashed_password):
        raise HTTPException(status_code=400, detail="Incorrect email or password")
    elif not user.is_active:
        raise HTTPException(status_code=400, detail="Inactive user")
        
    return {
        "access_token": create_access_token(user.id),
        "token_type": "bearer",
    }

@router.get("/login/google")
async def login_google():
    """
    Initiate Google OAuth2 flow.
    Setup Authlib or HTTPX to redirect to Google's OAuth 2.0 server.
    """
    # TODO: Implement actual Google OAuth flow
    return {"message": "Redirecting to Google..."}
    
@router.get("/auth/google/callback")
async def auth_google_callback(code: str):
    """
    Handle callback from Google OAuth2.
    """
    # TODO: Exchange code for token and create/update User
    return {"message": "Google authentication successful, token provided here."}
