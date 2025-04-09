<template>
  <div class="files-container py-4 px-3 px-md-5">
    <!-- Header -->
    <div class="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
      <div class="d-flex align-items-center">
        <h1 class="mb-0 fs-3 fw-semibold">📁 All Files</h1>
      </div>
      <button class="btn btn-primary shadow-sm d-flex align-items-center gap-1">
        <i class="bi bi-plus-lg"></i> New
      </button>
    </div>

    <!-- Recent Files Section -->
    <h5 class="text-muted mb-3">Recent Files</h5>
    <div class="row row-cols-2 row-cols-sm-3 row-cols-md-4 row-cols-lg-5 g-3 mb-5">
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
    <div v-for="(folder, index) in folders" :key="index" class="d-flex align-items-center py-3 border-bottom hover-bg-light folder-row">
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
export default {
  name: 'FilesBrowser',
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
    },
    async fetchRecentFiles() {
      try {
        const res = await fetch('http://localhost:3000/api/files');
        if (!res.ok) throw new Error('Failed to fetch files');
        const data = await res.json();
        this.recentFiles = data;
      } catch (error) {
        console.error('Error loading files:', error);
      }
    }
  },
  mounted() {
    this.fetchRecentFiles();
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

.file-card:hover {
  background-color: #f5f5f5;
  transform: scale(1.02);
}

.folder-row:hover {
  background-color: #f8f9fa;
  cursor: pointer;
}
</style>
