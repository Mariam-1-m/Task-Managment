from pydantic import BaseModel, ConfigDict

class TaskBase(BaseModel):
    title: str
    description: str
    status: str

class TaskCreate(TaskBase):
    pass

class TaskUpdate(TaskBase):
    pass

class TaskSchema(TaskBase):
    id: int

    model_config = {
        "from_attributes": True,
    }