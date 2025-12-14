# Use a base image with Python installed (e.g., Ubuntu, Debian, or a specific Python image)
FROM ubuntu:latest

# Prevents interactive prompts during package installations
ENV DEBIAN_FRONTEND=noninteractive

# Update package lists and install necessary dependencies
RUN apt-get update && \
  apt-get install -y python3 python3-pip python3-venv openssh-client && \
  rm -rf /var/lib/apt/lists/*

# Create virtual environment
RUN python3 -m venv /opt/ansible-venv

# Install Ansible in the virtual environment
RUN /opt/ansible-venv/bin/pip install ansible

# Add venv to PATH
ENV PATH="/opt/ansible-venv/bin:$PATH"

# Copy your Ansible playbooks, inventory, and roles into the image
COPY . /ansible

# Set the working directory
WORKDIR /ansible

# Fix directory permissions to avoid Ansible warning about world writable directory
RUN chmod 755 /ansible

# Change SSH private key permissions
RUN chmod 400 ./mykey.pem

# Define the default command to run when the container starts
CMD ["ansible", "--version"]
