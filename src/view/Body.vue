<template>
  <div class="files-browser-container">
    <!-- Header -->
    <div class="header-container">
      <div class="title-container">
        <h1>📁 All Files</h1>
      </div>
      <NewButton />
    </div>

    <!-- Recent Files Section -->
    <h5 class="section-title">Recent Files</h5>
    <div class="recent-files-grid">
      <div v-for="(file, index) in recentFiles" :key="index" class="file-card-container">
        <div class="file-card">
          <i :class="getFileIcon(file.type)" class="file-icon"></i>
          <div class="file-name" :title="file.name">{{ file.name }}</div>
        </div>
      </div>
    </div>

    <!-- Table Section -->
    <div class="table-container">
      <!-- Table Header -->
      <div class="table-header">
      <div class="header-name">Name</div>
      <div class="header-updated">Updated</div>
      <div class="header-size">Size</div>
      </div>

      <!-- Folders List -->
      <div v-for="(file, index) in files" :key="index" class="table-row">
      <div class="row-name">
        <i :class="getFileIcon(file.type)" class="row-icon"></i>
        <span class="row-text">{{ file.name }}</span>
      </div>
      <div class="row-updated">{{ file.date }}</div>
      <div class="row-size" style="display: flex; justify-content: space-between; align-items: center;">
        <div style="flex: 1; text-align: center;">{{ file.size }}</div>
        <i class="bi bi-three-dots-vertical options-icon"></i>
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
            get_recent: '0',
            is_archived: '0'
          }
        });
        console.log('Files data:', response.data);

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
            get_recent: '1',
            is_archived: '0'
          }
        });
        console.log('Files data:', response.data);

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
/* Main container with proper spacing for navbar and sidebar */
.files-browser-container {
  font-family: 'Segoe UI', Roboto, sans-serif;
  padding: 1rem;
  width: 80%; /* Adjust this to control the width of the container */
  min-width: 100%;
  min-height: calc(100vh - 72px);
  transition: margin-left 0.3s ease;
}

/* Header styles */
.header-container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-bottom: 1rem;
}

.title-container h1 {
  margin: 0;
  font-size: 1.25rem;
  font-weight: 600;
}

/* Recent files section */
.section-title {
  color: #6c757d;
  margin-bottom: 0.75rem;
}

.recent-files-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(225px, 1fr));
  gap: 0.75rem;
  margin-bottom: 1.5rem;
}

.file-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  height: 100%;
  padding: 0.75rem;
  border-radius: 12px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.1);
  transition: transform 0.2s ease, background-color 0.2s ease;
}

/* Table styles */
.table-container {
  width: 100%;
  overflow-x: auto;
}

.table-header, .table-row {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr;
  gap: 1rem;
  align-items: center;
}

.table-header {
  padding-bottom: 0.5rem;
  margin-bottom: 0.5rem;
  border-bottom: 1px solid #dee2e6;
  color: #6c757d;
  font-weight: 600;
  font-size: 0.75rem;
}

.table-row {
  padding: 0.75rem 0;
  border-bottom: 1px solid #dee2e6;
  transition: background-color 0.2s ease;
  width: 100%;
}

.row-name {
  display: flex;
  align-items: center;
  overflow: hidden;
}

.row-icon {
  font-size: 1.5rem;
  margin-right: 0.5rem;
  flex-shrink: 0;
}

.row-text {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-weight: 600;
}

.options-icon {
  color: #6c757d;
  cursor: pointer;
}

/* Hover effects */
.file-card:hover {
  background-color: #f5f5f5;
  transform: scale(1.02);
}

.table-row:hover {
  background-color: #f8f9fa;
  cursor: pointer;
}

/* Dark mode styles */
body.dark-mode .file-card {
  background-color: #333333;
}

body.dark-mode .file-card:hover {
  background-color: #474747;
}

body.dark-mode .table-row:hover {
  background-color: #444444;
}

/* Responsive adjustments */
@media (max-width: 992px) {
  .files-browser-container {
    margin-left: 0;
    width: 100%;
  }
  
  .recent-files-grid {
    grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
  }
}

@media (max-width: 768px) {
  .table-header, .table-row {
    grid-template-columns: 3fr 1fr;
  }
  
  .header-updated, .row-updated {
    display: none;
  }
  
  .header-size, .row-size {
    text-align: right;
  }
}

@media (max-width: 576px) {
  .files-browser-container {
    padding: 0.75rem;
  }
  
  .recent-files-grid {
    grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
    gap: 0.5rem;
  }
  
  .file-icon {
    font-size: 1.5rem;
  }
  
  .file-name {
    font-size: 0.65rem;
  }
  
  .table-header, .table-row {
    grid-template-columns: 1fr;
    gap: 0.5rem;
  }
  
  .row-name, .row-updated, .row-size {
    width: 100%;
  }
  
  .row-size {
    display: flex;
    justify-content: space-between;
  }
}
</style>