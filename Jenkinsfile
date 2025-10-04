pipeline {
    agent any

    environment {
        DOCKER_HUB_CREDENTIALS = credentials('dockerhub-credentials')  // Jenkins stored creds
        DOCKER_HUB_REPO = 'nottejas'
    }

    stages {
        stage('Checkout') {
            steps {
                git 'https://github.com/nottejas/Devops-Exp6.git'
            }
        }

        stage('Build & Test') {
            steps {
                dir('exp6/user-service') {
                    sh 'npm install'
                    sh 'npm test'
                }
                dir('exp6/order-service') {
                    sh 'npm install'
                    sh 'npm test'
                }
            }
        }

        stage('Docker Build') {
            steps {
                script {
                    sh "docker build -t $DOCKER_HUB_REPO/user-service:latest ./exp6/user-service"
                    sh "docker build -t $DOCKER_HUB_REPO/order-service:latest ./exp6/order-service"
                }
            }
        }

        stage('Docker Login & Push') {
            steps {
                script {
                    sh "echo $DOCKER_HUB_CREDENTIALS_PSW | docker login -u $DOCKER_HUB_CREDENTIALS_USR --password-stdin"
                    sh "docker push $DOCKER_HUB_REPO/user-service:latest"
                    sh "docker push $DOCKER_HUB_REPO/order-service:latest"
                }
            }
        }

        stage('Deploy') {
            steps {
                sh "docker run -d -p 3001:3001 --name user-service --rm $DOCKER_HUB_REPO/user-service:latest"
                sh "docker run -d -p 3002:3002 --name order-service --rm $DOCKER_HUB_REPO/order-service:latest"
            }
        }
    }
}
