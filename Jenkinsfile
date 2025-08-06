pipeline {
    agent any

    environment {
        COMPOSE_PROJECT_NAME = "forgeflow"
    }

    stages {
        stage('Clone Repo') {
            steps {
                git url: 'https://github.com/Pintucsc22/forgeflow.git', branch: 'main'
            }
        }

        stage('Build Docker Images') {
            steps {
                sh 'docker-compose build'
            }
        }

        stage('Start Services') {
            steps {
                sh 'docker-compose up -d'
            }
        }

        stage('Run Tests') {
            steps {
                echo '✅ You can add unit/integration tests here'
            }
        }

        stage('Stop Services') {
            steps {
                sh 'docker-compose down'
            }
        }
    }

    post {
        always {
            echo 'Cleaning up workspace...'
            deleteDir()
        }
    }
}
