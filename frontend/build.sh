#!/bin/bash
# Frontend build script
echo "Copying static assets..."
cp -r static public/
echo "Building React frontend..."
npm run build
echo "Frontend build completed!"