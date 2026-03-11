from sqlalchemy import Column, Integer, String, Float, ForeignKey, DateTime
from sqlalchemy.orm import relationship
from datetime import datetime
from database import Base

class Employee(Base):
    __tablename__ = "employees"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True)
    email = Column(String, unique=True, index=True)
    password_hash = Column(String)
    role = Column(String, default="officer")
    created_at = Column(DateTime, default=datetime.utcnow)

    farmers = relationship("Farmer", back_populates="employee")

class Farmer(Base):
    __tablename__ = "farmers"
    id = Column(Integer, primary_key=True, index=True)
    farmer_name = Column(String, index=True)
    location = Column(String)
    farm_size = Column(Float)
    contact_number = Column(String)
    created_by_employee = Column(Integer, ForeignKey("employees.id"))

    employee = relationship("Employee", back_populates="farmers")
    assessments = relationship("CropAssessment", back_populates="farmer")
    policies = relationship("Policy", back_populates="farmer")

class CropAssessment(Base):
    __tablename__ = "crop_assessments"
    id = Column(Integer, primary_key=True, index=True)
    farmer_id = Column(Integer, ForeignKey("farmers.id"))
    crop_type = Column(String)
    soil_type = Column(String)
    rainfall = Column(Float)
    temperature = Column(Float)
    pest_history = Column(Float)
    yield_history = Column(Float)
    risk_score = Column(Float)
    premium = Column(Float)

    farmer = relationship("Farmer", back_populates="assessments")

class Policy(Base):
    __tablename__ = "policies"
    id = Column(Integer, primary_key=True, index=True)
    farmer_id = Column(Integer, ForeignKey("farmers.id"))
    risk_score = Column(Float)
    premium = Column(Float)
    approval_status = Column(String, default="pending")
    approved_by = Column(Integer, ForeignKey("employees.id"), nullable=True)

    farmer = relationship("Farmer", back_populates="policies")
    approver = relationship("Employee")
    claims = relationship("Claim", back_populates="policy")

class Claim(Base):
    __tablename__ = "claims"
    id = Column(Integer, primary_key=True, index=True)
    policy_id = Column(Integer, ForeignKey("policies.id"))
    claim_amount = Column(Float)
    damage_description = Column(String)
    verification_status = Column(String, default="pending")

    policy = relationship("Policy", back_populates="claims")
