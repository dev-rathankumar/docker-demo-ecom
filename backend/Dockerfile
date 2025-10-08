FROM python:3.11-slim

ENV PYTHONDONTWRITEBYTECODE 1

ENV PYTHONUNBUFFERED 1

RUN apt-get update && apt-get upgrade -y && apt-get install -y \
    build-essential \
    && apt-get clean \
    && rm -rf /var/lib/apt/lists/*

# Set working directory
WORKDIR /app

# Install Python packages
COPY requirements.txt .

# Install all Python libraries from requirements.txt
RUN pip install -r requirements.txt

# Copy project files
COPY . .


# Expose port
EXPOSE 8000

# Start the app
# For development:
CMD ["python", "manage.py", "runserver", "0.0.0.0:8000"]

# For production (better performance, safer):
# CMD ["gunicorn", "project_name.wsgi:application", "--bind", "0.0.0.0:8000"]