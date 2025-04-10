<template>
  <div class="files-container p-4">
    <!-- Header with All Files and New button -->
    <div class="d-flex justify-content-between align-items-center mb-4">
      <div class="d-flex align-items-center">
        <h1 class="mb-0 fs-4">All Trashed Files</h1>
        <i class="bi bi-caret-down-fill ms-2 text-muted"></i>
      </div>
    </div>
    
    <!-- Recent Files Section -->
    <h6 class="text-muted mb-3">Recent Deleted Files</h6>
    
    <!-- Recent Files Grid -->
    <div class="d-flex mb-4 gap-3 overflow-auto">
      <div v-for="(file, index) in recentFiles" :key="index" class="file-card bg-light rounded p-3 text-center" style="min-width: 300px; width: 150px;">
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
      <div style="width: 25%;" class="fw-bold">Trash Date</div>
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
          <DropdownTrash
            :fileIndex="index" 
            :isOpen="dropdownIndex === index"
            @toggle="toggleDropdown"
            @delete="deleteFile"
            @restore ="restoreFolder" />
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import NewButton from '../components/NewButton.vue';
import DropdownTrash from '../components/TrashDropdown.vue';
export default {
  name: 'FilesBrowser',
  components: {
    NewButton,
    DropdownTrash
  },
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
      ],
      dropdownIndex: null
    }
  },
  methods: {
    //Toggle dropdown visibility
  toggleDropdown(index) {
    this.dropdownIndex = this.dropdownIndex === index ? null : index;
    event.stopPropagation(); //This line will Prevent the click from bubbling up
  },

  //delting the folder place holder
  deleteFile(index) {
    console.log(`Delete folder: ${this.folders[index].name}`);
    this.dropdownIndex = null; //Closes dropdown after action
  },
  //Restoreing the file handler
  restoreFolder(index) {
    console.log(`Restore folder: ${this.folders[index].name}`);
    this.dropdownIndex = null; //Closes dropdown after action
  },
  handleClickOutside(event) {
   if (this.dropdownIndex !== null && !event.target.closest('.dropdown')) {
      this.dropdownIndex = null;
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
    },
  },
  mounted() {
  // evnet listener for closing dropdown when person clicks outside of the doprdown
  document.addEventListener('click', this.handleClickOutside);
 },
  beforeUnmount() {
    //gets rid of the dropdown when selcing one of the 2 options of the dropdown
    document.removeEventListener('click', this.handleClickOutside);
  }
}
</script>

<style scoped>
.files-container {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
}

/* Light Mode Hover */
.hover-bg-light:hover {
  background-color: #f8f9fa;
}

/* Dark Mode Hover */
body.dark-mode .hover-bg-light:hover {
  background-color: #444444; /* Dark gray for hover state in dark mode */
}

/* Cursor pointer style */
.cursor-pointer {
  cursor: pointer;
}

/* File card styling */
.file-card {
  transition: all 0.2s ease;
}

/* Light mode file card hover */
.file-card:hover {
  background-color: #f0f0f0;
}

/* Dark mode file card hover */
body.dark-mode .file-card:hover {
  background-color: #333333; /* Dark gray for file card hover in dark mode */
}

/* Folder row styling */
.files-list .d-flex {
  transition: background-color 0.2s ease;
}

/* Light mode folder row hover */
.files-list .d-flex:hover {
  background-color: #f8f9fa;
}

/* Dark mode folder row hover */
body.dark-mode .files-list .d-flex:hover {
  background-color: #444444; /* Dark gray for folder hover in dark mode */
}
</style>
