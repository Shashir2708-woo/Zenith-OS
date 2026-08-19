export const FIRESTORE_SECURITY_RULES = `rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    // User root document and profile
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
      
      // Conversations subcollection
      match /conversations/{conversationId} {
        allow read, write: if request.auth != null && request.auth.uid == userId;
        
        // Messages inside conversations
        match /messages/{messageId} {
          allow read, write: if request.auth != null && request.auth.uid == userId;
        }
      }
      
      // Memory Vault
      match /memories/{memoryId} {
        allow read, write: if request.auth != null && request.auth.uid == userId;
      }
      
      // Goals
      match /goals/{goalId} {
        allow read, write: if request.auth != null && request.auth.uid == userId;
      }
      
      // Projects and Kanban tasks
      match /projects/{projectId} {
        allow read, write: if request.auth != null && request.auth.uid == userId;
      }
      
      // Academic / Study hub data
      match /academic/{docId} {
        allow read, write: if request.auth != null && request.auth.uid == userId;
      }
      
      // Analytics & Focus logs
      match /analytics/{docId} {
        allow read, write: if request.auth != null && request.auth.uid == userId;
      }
    }
  }
}`;
