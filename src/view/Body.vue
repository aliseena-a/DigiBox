<template>
  <div class="files-container py-4 px-3 px-md-5">
    <!-- Header -->
    <div class="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
      <div class="d-flex align-items-center">
        <h1 class="mb-0 fs-3 fw-semibold">📁 All Files</h1>
      </div>
      <NewButton class="btn btn-primary text-white shadow-sm d-flex align-items-center gap-1">
        <i class="bi bi-plus-lg"></i> New
      </NewButton>
    </div>

    <!-- Recent Files Section -->
    <h5 class="text-muted mb-3">Recent Files</h5>
    <div class="row row-cols-2 row-cols-sm-3 row-cols-md-4 row-cols-lg-5 g-3 mb-5" >
      <div v-for="(file, index) in recentFiles" :key="index" class="col">
        <div class="card h-100 shadow-sm border-0 file-card text-center p-3">
          <i :class="getFileIcon(file.type)" class="fs-1 mb-2"></i>
          <div class="file-name text-truncate small fw-medium" :title="file.name">{{ file.name }}</div>
        </div>
      </div>
    </div>

    <!-- Table Header -->
    <div class="d-flex align-items-center border-bottom pb-2 mb-2 text-muted fw-semibold small">
      <div style="width: 50%;">Name</div>
      <div style="width: 25%;">Updated</div>
      <div style="width: 25%;">Size</div>
    </div>

    <!-- Folders List -->
    <div v-for="(folder, index) in folders" :key="index" class="d-flex align-items-center py-3 border-bottom hover-bg-light folder-row" style="min-width: 1300px;">   <!-- adjust min-width for size -->
      <div class="d-flex align-items-center" style="width: 50%;">
        <i class="bi bi-folder-fill text-warning me-2 fs-5"></i>
        <span class="fw-semibold">{{ folder.name }}</span>
      </div>
      <div style="width: 25%;">{{ folder.updated }}</div>
      <div style="width: 25%;" class="d-flex justify-content-between align-items-center">
        <span>{{ folder.size }}</span>
        <i class="bi bi-three-dots-vertical text-muted cursor-pointer"></i>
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
      recentFiles: [],
      folders: [
        { name: 'My Box Notes', updated: 'Today by Ji Duff', size: '0 Files' },
        { name: 'Default Sync Folder', updated: 'Oct 17, 2024', size: '0 Files' },
        { name: '2022', updated: 'Today by Ji Duff', size: '0 Files' },
        { name: '2021', updated: 'Today by Ji Duff', size: '0 Files' },
        { name: '2020', updated: 'Today by Ji Duff', size: '0 Files' },
        { name: '2019', updated: 'Today by Ji Duff', size: '0 Files' }
      ]
    }
  },
  methods: {
    // Load the user, stringify and get files
    async loadStuff() {
      this.user = await this.getSession();
      this.user = JSON.stringify(this.user);
      this.recentFiles = await this.getRecentFiles();
      this.files = await this.getFiles();
    },

    //Code to get signed up user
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
      
    //Code to get files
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

    //Code to get the most recent files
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

    //Helper Function to simplify the type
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
  font-family: 'Segoe UI', Roboto, sans-serif;
}

.file-card {
  transition: transform 0.2s ease, background-color 0.2s ease;
  border-radius: 12px;
}

/* Hover styles for light mode */
.file-card:hover {
  background-color: #f5f5f5;
  transform: scale(1.02);
}

/* Hover styles for dark mode */
body.dark-mode .file-card:hover {
  background-color: #333333; /* Adjust to a dark gray or preferred color */
  transform: scale(1.02);
}

/* Folder row hover styles */
.folder-row:hover {
  background-color: #f8f9fa;
  cursor: pointer;
}

/* Dark mode folder row hover */
body.dark-mode .folder-row:hover {
  background-color: #444444; /* Dark gray for dark mode */
}
</style>