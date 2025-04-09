<template>
  <div class="files-container p-4">
    <!-- Header with All Files and New button -->
    <div class="d-flex justify-content-between align-items-center mb-4">
      <div class="d-flex align-items-center">
        <h1 class="mb-0 fs-4">All Files</h1>
        <i class="bi bi-caret-down-fill ms-2 text-muted"></i>
      </div>
      <NewButton />
    </div>
    
    <!-- Recent Files Section -->
    <h6 class="text-muted mb-3">Recent Files</h6>
    
    <!-- Recent Files Grid -->
    <div class="d-flex mb-4 gap-3 overflow-auto">
      <div v-for="(file, index) in recentFiles" :key="index" class="file-card bg-light rounded p-3 text-center" style="min-width: 150px; width: 150px;">
        <div class="file-icon mb-2">
          <i :class="getFileIcon(file.type)" style="font-size: 32px;"></i>
        </div>
        <div class="file-name text-truncate" style="font-size: 12px;">{{ file.name }}</div>
      </div>
    </div>
    
    <!-- Files Table Header -->
    <div class="d-flex align-items-center py-2 border-bottom">
      <div class="d-flex align-items-center" style="width: 50%;">
        <span class="fw-bold">Name</span>
        <i class="bi bi-caret-down-fill ms-1 text-muted small"></i>
      </div>
      <div style="width: 25%;" class="fw-bold">Updated</div>
      <div style="width: 25%;" class="fw-bold">Size</div>
    </div>
    
    <!-- Folders List -->
    <div class="files-list">
      <div v-for="(file, index) in files" :key="index" class="d-flex align-items-center py-3 border-bottom hover-bg-light cursor-pointer">
        <div class="d-flex align-items-center" style="width: 50%;">
          <i :class="getFileIcon(file.type)" style="font-size: 24px;"></i>
          <span>{{ file.name }}</span>
        </div>
        <div style="width: 25%;">{{ file.date }}</div>
        <div style="width: 25%;" class="d-flex justify-content-between">
          <span>{{ file.size }}</span>
          <div class="dropdown">
            <button class="btn btn-sm text-muted" type="button" data-bs-toggle="dropdown">
              <i class="bi bi-three-dots"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import NewButton from '../components/NewButton.vue';
import axios from 'axios';

export default {
  name: 'FilesBrowser',
  components: {
    NewButton
  },
  // For this, we have to return all the files based on the firestore 'files/user' collection.
  data() {
    return {
      user: null,
      recentFiles: [],
      files: [],
    }
  },
  async created(){
    await this.loadStuff();
  },
  methods: {
    async loadStuff() {
      this.user = await this.getSession();
      this.user = JSON.stringify(this.user);
      this.recentFiles = await this.getRecentFiles();
      this.files = await this.getFiles();
    },

    async getSession() {
          try {
            // We have to get the email of the current user from the session.
            const response = await axios.get('http://localhost:3000/session');
            console.log('Session data:', response.data);
            return response.data
          } catch (error) {
            console.error('Error fetching session:', error);
          }
        },
    async getFiles() {
      try{
        const response = await axios.get('http://localhost:3000/files', {
          params: {
            user: this.user,
            get_recent: '0'
          }
        });
        console.log('Files data:', response.data);

        // Writing it to another array with just name, type and download url
        const files = response.data.map(file => {
          return {
            name: file.filename,
            type: this.simplifyType(file.metadata.contentType),
            date: file.date,
            size: Math.round(file.size/1024)+'KB',
            download_url: file.url
          };
        });

        console.log('Files:', files);
        
        return files;
      }catch (error) {
        console.error('Error fetching files:', error);
      }
    },
    async getRecentFiles() {
      try{
        const response = await axios.get('http://localhost:3000/files', {
          params: {
            user: this.user,
            get_recent: '1'
          }
        });
        console.log('Files data:', response.data);

        // Writing it to another array with just name, type and download url
        const files = response.data.map(file => {
          return {
            name: file.filename,
            type: this.simplifyType(file.metadata.contentType),
            download_url: file.url
          };
        });

        console.log('Files:', files);
        
        return files;
      }catch (error) {
        console.error('Error fetching files:', error);
      }
    },
    //Function to simplify the type
    simplifyType(type) {
      if (type.startsWith('image/')) {
        return 'image';
      } else if(type.includes('pdf')) {
        return 'pdf';
      } else if(type.includes('html')) {
        return 'code';
      } else {
        return '';
      }
    },

    // Function to get the icon class based on file type
    getFileIcon(type) {
      switch(type) {
        case 'image':
          return 'bi bi-file-earmark-image text-success';
        case 'code':
          return 'bi bi-file-earmark-code text-danger';
        case 'pdf':
          return 'bi bi-file-earmark-pdf text-primary';
        default:
          return 'bi bi-file-earmark text-secondary';
      }
    }
  }
}
</script>

<style scoped>
.files-container {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
}

.hover-bg-light:hover {
  background-color: #f8f9fa;
}

.cursor-pointer {
  cursor: pointer;
}

.file-card {
  transition: all 0.2s ease;
}

.file-card:hover {
  background-color: #f0f0f0;
}
</style>