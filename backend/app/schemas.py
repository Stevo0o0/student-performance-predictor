
from pydantic import BaseModel, Field


class StudentInput(BaseModel):
    # Student information
    school: str
    sex: str
    age: int = Field(ge=15, le=22)
    address: str
    famsize: str
    Pstatus: str

    # Parents' education and jobs
    Medu: int = Field(ge=0, le=4)
    Fedu: int = Field(ge=0, le=4)
    Mjob: str
    Fjob: str
    guardian: str

    # Academic and lifestyle information
    reason: str
    traveltime: int = Field(ge=1, le=4)
    studytime: int = Field(ge=1, le=4)
    failures: int = Field(ge=0, le=4)

    # Support and activities
    schoolsup: str
    famsup: str
    paid: str
    activities: str
    nursery: str
    higher: str
    internet: str
    romantic: str

    # Personal and social factors
    famrel: int = Field(ge=1, le=5)
    freetime: int = Field(ge=1, le=5)
    goout: int = Field(ge=1, le=5)
    Dalc: int = Field(ge=1, le=5)
    Walc: int = Field(ge=1, le=5)
    health: int = Field(ge=1, le=5)
    absences: int = Field(ge=0)


class PredictionResponse(BaseModel):
    predicted_grade: float
