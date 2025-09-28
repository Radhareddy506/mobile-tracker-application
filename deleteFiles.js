const fs = require("fs");
const path = require("path");

const targetDir = "D:\\test photos";

function deleteAllFilesInDirectory(dir) {
  try {
    const files = fs.readdirSync(dir);

    files.forEach((file) => {
      const filePath = path.join(dir, file);

      // Delete only files (ignore folders)
      if (fs.lstatSync(filePath).isFile()) {
        fs.unlinkSync(filePath);
        console.log(`🗑 Deleted: ${filePath}`);
      }
    });

    console.log("✅ All files deleted successfully from:", dir);
  } catch (err) {
    console.error("❌ Error while deleting files:", err);
  }
}

// Run the deletion
deleteAllFilesInDirectory(targetDir);
