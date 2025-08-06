pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                echo 'Cloning project from GitHub...'
            }
        }

        stage('Build & Deploy') {
            steps {
                echo 'Building and Deploying via Docker Compose...'
                sh 'docker-compose down --volumes --remove-orphans || true'
                sh 'docker-compose build'
                sh 'docker-compose up -d'
            }
        }
    }
}
