<template>
  <div class="files-container py-4 px-3 px-md-5">
    <!-- Header -->
    <div class="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
      <div class="d-flex align-items-center">
        <h1 class="mb-0 fs-3 fw-semibold">📁 All Files</h1>
      </div>
      <NewButton />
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

    <!-- Files List -->
    <div v-for="(file, index) in files" :key="index"
      class="d-flex align-items-center py-3 border-bottom hover-bg-light folder-row" style="min-width: 1300px;">
      <!-- adjust min-width for size -->
      <div class="d-flex align-items-center" style="width: 50%;">
        <i :class="getFileIcon(file.type)" style="font-size: 24px;"></i>
        <span class="fw-semibold">{{ file.name }}</span>
      </div>
      <div style="width: 25%;">{{ file.date }}</div>
      <div style="width: 25%;" class="d-flex justify-content-between align-items-center">
        <span>{{ file.size }}</span>
        <Dropdown :fileIndex="index" :isOpen="dropdownIndex === index" @toggle="toggleDropdown" @delete="deleteFile"
          @download="downloadFile" @rename="renameFile" />
      </div>
    </div>
  </div>
</template>


<script>
import NewButton from '../components/NewButton.vue';
import Dropdown from '../components/Dropdown.vue';
import axios from 'axios';

export default {
  name: 'FilesBrowser',
  components: {
    NewButton,
    Dropdown
  },
  // For this, we have to return all the files based on the firestore 'files/user' collection.
  data() {
    return {
      user: null,
      recentFiles: [],
      files: [],
      dropdownIndex: null
    }
  },
  async created() {
    await this.loadStuff();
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
      try {
        const response = await axios.get('http://localhost:3000/files', {
          params: {
            user: this.user,
            get_recent: '0',
            is_archived: '0'
          }
        });
        console.log('Files data:', response.data);

        // Writing it to another array with just name, type and download url
        const files = response.data.map(file => {
          return {
            name: file.filename,
            type: this.simplifyType(file.metadata.contentType),
            date: file.date,
            size: Math.round(file.size / 1024) + 'KB',
            download_url: file.url
          };
        });

        console.log('Files:', files);

        return files;
      } catch (error) {
        console.error('Error fetching files:', error);
      }
    },

    //Code to get the most recent files
    async getRecentFiles() {
      try {
        const response = await axios.get('http://localhost:3000/files', {
          params: {
            user: this.user,
            get_recent: '1',
            is_archived: '0'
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
      } catch (error) {
        console.error('Error fetching files:', error);
      }
    },

    //Helper Function to simplify the type
    simplifyType(type) {
      if (type.startsWith('image/')) {
        return 'image';
      } else if (type.includes('pdf')) {
        return 'pdf';
      } else if (type.includes('html')) {
        return 'code';
      } else {
        return '';
      }
    },

    // Function to get the icon class based on file type
    getFileIcon(type) {
      switch (type) {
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
    toggleDropdown(index) {
      this.dropdownIndex = this.dropdownIndex === index ? null : index;
      event.stopPropagation(); // Prevent the click from bubbling up
    },

    // Delete file handler
    async deleteFile(index) {
      this.file = this.files[index];
      this.filename = this.file.name;
      console.log(`Deleting file: ${this.filename}`);

      try {
        const request = await axios.get('http://localhost:3000/delete', {
          params: {
            user: this.user,
            filename: this.filename,
            in_trash: '0'
          }
        });
        console.log('Success!');
      } catch (error) {
        console.error('Error deleting file:', error);
      }
    },

    // Download file handler
    async downloadFile(index) {
      this.file = this.files[index];
      this.filename = this.file.name;
      console.log(`Download file: ${this.filename}`);

      //try catch request to download the file
      try {
        const response = await axios.get('http://localhost:3000/download', {
          params: {
            user: this.user,
            filename: this.filename
          }
        });
        console.log('Download response:', response.data);

        //Now, we have to download the file using the url we got from the response.
        //For this, we need a link element and set the href to the url we got from the response.
        const link = document.createElement('a');
        link.href = response.data;

        // This just "appends" it and then removes it, so it doesn't show up in the DOM.
        document.body.appendChild(link);
        link.setAttribute('download', this.filename);
        link.click();
        document.body.removeChild(link);

      } catch (error) {
        console.error('Error downloading file:', error);
      }
    },

    // Rename file handler
    async renameFile(index) {
      this.file = this.files[index];
      this.filename = this.file.name;
      this.newfilename = this.filename;
      console.log(`Renaming file: ${this.filename}`);

      //TO FRONTEND PEOPLE: Make it look nicer, put it at the top of the screen or smth.
      const text = document.createElement('input');
      text.type = 'text';
      document.body.appendChild(text);
      text.focus();
      text.select();
      // When the user clicks enter, it becomes the new name.

      //Request time!
      try {
        this.newfilename = await new Promise((resolve) => {
          text.addEventListener('keydown', (event) => {
            if (event.key === 'Enter') {
              resolve(text.value);
              document.body.removeChild(text); // Remove the input field after renaming
            }
          });
        });

        console.log('New filename:', this.newfilename);
        console.log('Old filename:', this.filename);
        console.log('User:', this.user);
        const request = await axios.post('http://localhost:3000/rename', {
            user: this.user,
            oldName: this.filename,
            newName: this.newfilename
        });
        console.log('Successfully renamed to:', request.data);
      } catch (error) {
        console.error('Error renaming file:', error);
      }
    },

    // Close dropdown when clicking outside
    handleClickOutside(event) {
      if (this.dropdownIndex !== null && !event.target.closest('.dropdown')) {
        this.dropdownIndex = null;
      }
    },
  },
  mounted() {
    document.addEventListener('click', this.handleClickOutside);
  },
  beforeUnmount() {
    // Remove event listener when component is destroyed
    document.removeEventListener('click', this.handleClickOutside);
  }
}
</script>

<style scoped>
.files-container {
  font-family: 'Segoe UI', Roboto, sans-serif;
  height: 80vh;
  /* Adjust height as needed for the whole, this just makes it go at the top pretty much... */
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
  background-color: #474747;
  /* Adjust to a dark gray or preferred color */
  transform: scale(1.02);
}

/* file card dark mode */
body.dark-mode .file-card {
  background-color: #333333;
  /* Adjust to a dark gray or preferred color */
  transform: scale(1.02);
}

/* Folder row hover styles */
.folder-row:hover {
  background-color: #f8f9fa;
  cursor: pointer;
}

/* Dark mode folder row hover */
body.dark-mode .folder-row:hover {
  background-color: #444444;
  /* Dark gray for dark mode */
}
</style>