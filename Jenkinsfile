pipeline {
  agent any
  options { skipDefaultCheckout(true) }
  tools { nodejs 'NodeJS-24' }
  stages {
    stage('Checkout') {
      steps {
        deleteDir()
        checkout scm
      }
    }
    stage('Tests and Coverage') {
      steps {
        sh 'node --version'
        sh 'npm ci'
        sh 'npm run coverage'
      }
    }
    stage('SonarQube Analysis') {
      when {branch 'main'}
      steps {
        script {
          def scannerHome = tool 'SonarScanner'
          withSonarQubeEnv('IS313-Finals-SonarQube') {
            withEnv(["SCANNER_HOME=${scannerHome}"]) {
              sh '"$SCANNER_HOME/bin/sonar-scanner"'
            }
          }
        }
      }
    }
    stage('Quality Gate') {
      when {branch 'main'}
      steps {
        timeout(time: 10, unit: 'MINUTES') {
          script {
            def gate = waitForQualityGate()
            if (gate.status != 'OK') {
              error "Quality gate failed: ${gate.status}"
            }
          }
        }
      }
    }
    stage('Build') {
      when {
        anyOf {
          branch 'main'
          branch 'develop'
        }
      }
      steps { sh 'npm run build' }
    }
    stage('Archive Artifact') {
      when {branch 'main'}
      steps {
        sh 'tar -czf "react-app-${BUILD_NUMBER}.tgz" dist Dockerfile'
        archiveArtifacts(
          artifacts: "react-app-${env.BUILD_NUMBER}.tgz",
          fingerprint: true
        )
      }
    }
  }
  post {
    success { echo 'Quality gate passed and artifact archived.' }
    failure { echo 'Inspect the failed stage and SonarQube dashboard.' }
  }
}

