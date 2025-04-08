<template>
    <div class="files-container p-4">
      <!-- Header with All Files and New button -->
      <div class="d-flex justify-content-between align-items-center mb-4">
        <div class="d-flex align-items-center">
          <h1 class="mb-0 fs-4">All Files</h1>
          <i class="bi bi-caret-down-fill ms-2 text-muted"></i>
        </div>
        <button class="btn btn-outline-secondary rounded-3 px-3">
          New <i class="bi bi-plus ms-1"></i>
        </button>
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
        <div v-for="(folder, index) in folders" :key="index" class="d-flex align-items-center py-3 border-bottom hover-bg-light cursor-pointer">
          <div class="d-flex align-items-center" style="width: 50%;">
            <i class="bi bi-folder-fill text-warning me-2" style="font-size: 24px;"></i>
            <span>{{ folder.name }}</span>
          </div>
          <div style="width: 25%;">{{ folder.updated }}</div>
          <div style="width: 25%;" class="d-flex justify-content-between">
            <span>{{ folder.size }}</span>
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
  export default {
    name: 'FilesBrowser',
    data() {
      return {
        recentFiles: [
          { name: '2016-01-22 11.jpg', type: 'image' },
          { name: '2016-01-14 01.jpg', type: 'image' },
          { name: 'mike.webdoc.html', type: 'code' },
          { name: '2016-01-19 02.pdf', type: 'pdf' }
        ],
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