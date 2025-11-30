pipeline {
    agent any

    environment {
        // โหลด environment variables จากไฟล์ .env
        ENV_FILE = '.env'
    }

    stages {
        stage('Checkout') {
            steps {
                git branch: 'main', url: 'https://github.com/iiceweb/FinalAssignment.git'
            }
        }

        stage('Validate Docker Compose') {
            steps {
                script {
                    // โหลด .env ก่อน validate
                    sh 'export $(cat $ENV_FILE | xargs) && docker compose config'
                }
            }
        }

        stage('Build & Deploy') {
            steps {
                script {
                    // โหลด .env ก่อน run
                    sh 'export $(cat $ENV_FILE | xargs) && docker compose up -d --build'
                }
            }
        }

        stage('Health Check') {
            steps {
                script {
                    sh '''
                    export $(cat $ENV_FILE | xargs)
                    docker compose ps
                    '''
                }
            }
        }
    }

    post {
        always {
            echo "Cleaning up old Docker resources..."
            sh 'docker image prune -f'
            sh 'docker container prune -f'
        }
        success {
            echo "✅ Deployment succeeded!"
        }
        failure {
            echo "❌ Deployment failed!"
            sh 'export $(cat $ENV_FILE | xargs) && docker compose logs --tail=50'
        }
    }
}
