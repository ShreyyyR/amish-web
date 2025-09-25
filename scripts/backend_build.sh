#!/bin/bash
# Backend build script
echo "Installing Python dependencies..."
cd backend
python3 -m pip install -r requirements.txt
echo "Backend dependencies installed!"