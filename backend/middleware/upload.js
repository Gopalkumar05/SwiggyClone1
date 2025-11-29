

// const multer = require('multer');
// const path = require('path');
// const fs = require('fs');

// // Ensure uploads directory exists
// const ensureUploadsDir = (destination) => {
//   const uploadDir = path.join(__dirname, '..', destination);
//   if (!fs.existsSync(uploadDir)) {
//     fs.mkdirSync(uploadDir, { recursive: true });
//     console.log(`✅ Created directory: ${uploadDir}`);
//   }
//   return uploadDir;
// };

// // Configure multer for local storage
// const storage = multer.diskStorage({
//   destination: function (req, file, cb) {
//     const uploadPath = ensureUploadsDir('uploads/restaurants');
//     console.log(`📁 Saving file to: ${uploadPath}`);
//     cb(null, uploadPath);
//   },
//   filename: function (req, file, cb) {
//     // Create unique filename with original extension
//     const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
//     const originalName = path.parse(file.originalname).name.replace(/\s+/g, '-');
//     const extension = path.extname(file.originalname).toLowerCase();
//     const filename = `restaurant-${originalName}-${uniqueSuffix}${extension}`;
//     console.log(`📁 Saving file as: ${filename}`);
//     cb(null, filename);
//   }
// });

// // File filter
// const fileFilter = (req, file, cb) => {
//   const allowedMimes = ['image/jpeg', 'image/png', 'image/jpg', 'image/webp'];
  
//   if (allowedMimes.includes(file.mimetype)) {
//     cb(null, true);
//   } else {
//     cb(new Error(`Invalid file type. Only ${allowedMimes.join(', ')} are allowed.`), false);
//   }
// };

// // Create multer instance
// const upload = multer({
//   storage: storage,
//   fileFilter: fileFilter,
//   limits: {
//     fileSize: 5 * 1024 * 1024, // 5MB limit
//     files: 5 // Maximum 5 files
//   }
// });

// // Middleware for multiple file upload
// // const uploadMultiple = (fieldName, maxCount = 5) => {
// //   return (req, res, next) => {
// //     console.log('🖼️ Multer middleware processing files...');
// //     console.log('📦 Request files:', req.files);
// //     console.log('📦 Request body:', req.body);
    
// //     upload.array(fieldName, maxCount)(req, res, (err) => {
// //       if (err) {
// //         console.error('❌ Multer error:', err.message);
// //         return res.status(400).json({
// //           success: false,
// //           message: err.message
// //         });
// //       }
      
// //       // Log uploaded files info
// //       if (req.files && req.files.length > 0) {
// //         console.log(`✅ Multer processed ${req.files.length} files:`);
// //         req.files.forEach((file, index) => {
// //           console.log(`   ${index + 1}. ${file.originalname} → ${file.filename}`);
// //           console.log(`      Path: ${file.path}`);
// //           console.log(`      Size: ${file.size} bytes`);
// //           console.log(`      Destination: ${file.destination}`);
// //         });
        
// //         // Verify files were actually saved
// //         req.files.forEach((file, index) => {
// //           if (fs.existsSync(file.path)) {
// //             console.log(`✅ File ${index + 1} verified on disk`);
// //           } else {
// //             console.error(`❌ File ${index + 1} NOT found on disk: ${file.path}`);
// //           }
// //         });
// //       } else {
// //         console.log('📷 No files received by multer');
// //       }
      
// //       next();
// //     });
// //   };
// // };


// // Middleware for multiple file upload with form data
// const uploadMultiple = (fieldName, maxCount = 5) => {
//   return (req, res, next) => {
//     console.log('🖼️ Multer middleware processing files...');
//     console.log('📦 Initial request body:', req.body);
//     console.log('📦 Initial request files:', req.files);
    
//     // Use upload.any() to handle both files and form fields
//     upload.any()(req, res, (err) => {
//       if (err) {
//         console.error('❌ Multer error:', err.message);
//         return res.status(400).json({
//           success: false,
//           message: err.message
//         });
//       }
      
//       // Log uploaded files info
//       if (req.files && req.files.length > 0) {
//         console.log(`✅ Multer processed ${req.files.length} files:`);
//         req.files.forEach((file, index) => {
//           console.log(`   ${index + 1}. ${file.originalname} → ${file.filename}`);
//           console.log(`      Path: ${file.path}`);
//           console.log(`      Size: ${file.size} bytes`);
//           console.log(`      Destination: ${file.destination}`);
//           console.log(`      Fieldname: ${file.fieldname}`);
//         });
        
//         // Verify files were actually saved
//         req.files.forEach((file, index) => {
//           if (fs.existsSync(file.path)) {
//             console.log(`✅ File ${index + 1} verified on disk`);
//           } else {
//             console.error(`❌ File ${index + 1} NOT found on disk: ${file.path}`);
//           }
//         });
//       } else {
//         console.log('📷 No files received by multer');
//       }
      
//       // Log form data received
//       console.log('📋 Form data received:', req.body);
      
//       next();
//     });
//   };
// };

// // Process uploaded files for local storage
// const processUploadedFiles = (req, res, next) => {
//   try {
//     console.log('🔧 Processing uploaded files for database...');
    
//     if (!req.files || req.files.length === 0) {
//       console.log('📷 No files to process');
//       req.body.images = [];
//       return next();
//     }

//     // Process files for database storage
//     const processedFiles = req.files.map(file => {
//       const fileInfo = {
//         public_id: file.filename,
//         url: `/uploads/restaurants/${file.filename}`,
//         originalName: file.originalname,
//         size: file.size,
//         mimetype: file.mimetype,
//         path: file.path // Store actual path for cleanup
//       };
//       console.log(`📄 Processed file for DB: ${fileInfo.url}`);
//       return fileInfo;
//     });

//     req.body.images = processedFiles;
//     console.log(`✅ Total ${processedFiles.length} files processed for database`);

//     next();
//   } catch (error) {
//     console.error('💥 Error processing uploaded files:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Error processing uploaded files'
//     });
//   }
// };

// // Clean up uploaded files on error
// const cleanupUploadedFiles = (req, res, next) => {
//   // Store cleanup function in response
//   res.cleanupFiles = () => {
//     if (req.files && req.files.length > 0) {
//       console.log('🧹 Cleaning up uploaded files...');
//       req.files.forEach(file => {
//         if (file.path && fs.existsSync(file.path)) {
//           try {
//             fs.unlinkSync(file.path);
//             console.log(`🗑️ Deleted file: ${file.path}`);
//           } catch (cleanupError) {
//             console.error(`❌ Error deleting file ${file.path}:`, cleanupError);
//           }
//         }
//       });
//     }
//   };
//   next();
// };

// // Middleware for single file upload (avatar, profile image, etc.)
// const uploadSingle = (fieldName = 'avatar') => {
//   return (req, res, next) => {
//     upload.single(fieldName)(req, res, (err) => {
//       if (err) {
//         console.error("❌ Multer single upload error:", err.message);
//         return res.status(400).json({
//           success: false,
//           message: err.message
//         });
//       }

//       // Convert single file into req.files array
//       if (req.file) {
//         req.files = [req.file];
//         console.log(`📁 Single file uploaded: ${req.file.filename}`);
//       } else {
//         console.log("📷 No file received in single upload");
//       }

//       next();
//     });
//   };
// };


// module.exports = {
//   uploadMultiple,
//   uploadSingle,
//   processUploadedFiles,
//   cleanupUploadedFiles
// };


// middleware/upload.js
const multer = require("multer");
const path = require("path");
const fs = require("fs");

/* ---------------------------------------------------
   ENSURE UPLOAD FOLDER EXISTS
--------------------------------------------------- */
const ensureDir = (folder) => {
  const fullPath = path.join(__dirname, "..", folder);

  if (!fs.existsSync(fullPath)) {
    fs.mkdirSync(fullPath, { recursive: true });
    console.log("📁 Created folder:", fullPath);
  }

  return fullPath;
};

/* ---------------------------------------------------
   MULTER STORAGE (LOCAL)
--------------------------------------------------- */
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const folder = ensureDir("uploads/restaurants");
    cb(null, folder);
  },

  filename: (req, file, cb) => {
    const unique = Date.now() + "-" + Math.round(Math.random() * 1e9);
    const cleanName = file.originalname.replace(/\s+/g, "-");
    const ext = path.extname(cleanName).toLowerCase();
    const base = path.basename(cleanName, ext);

    const finalName = `rest-${base}-${unique}${ext}`;
    cb(null, finalName);
  },
});

/* ---------------------------------------------------
   FILE FILTER
--------------------------------------------------- */
const allowedImages = ["image/jpeg", "image/png", "image/webp", "image/jpg"];

const fileFilter = (req, file, cb) => {
  if (allowedImages.includes(file.mimetype)) cb(null, true);
  else cb(new Error("Only JPEG, PNG, JPG, WEBP allowed"), false);
};

/* ---------------------------------------------------
   INIT MULTER
--------------------------------------------------- */
const uploader = multer({
  storage: storage,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB
    files: 5,
  },
  fileFilter,
});

/* ---------------------------------------------------
   MULTIPLE FILE UPLOAD (images)
--------------------------------------------------- */
const uploadMultiple = (field = "images", max = 5) => {
  return (req, res, next) => {
    uploader.array(field, max)(req, res, (err) => {
      if (err) {
        console.error("❌ Multer error:", err.message);
        return res.status(400).json({ success: false, message: err.message });
      }

      next();
    });
  };
};

/* ---------------------------------------------------
   SINGLE FILE UPLOAD (avatar etc)
--------------------------------------------------- */
const uploadSingle = (field = "avatar") => {
  return (req, res, next) => {
    uploader.single(field)(req, res, (err) => {
      if (err) return res.status(400).json({ success: false, message: err.message });
      next();
    });
  };
};

/* ---------------------------------------------------
   PROCESS FILES FOR DB
--------------------------------------------------- */
const processUploadedFiles = (req, res, next) => {
  if (!req.files || req.files.length === 0) {
    req.body.images = [];
    return next();
  }

  req.body.images = req.files.map((file) => ({
    public_id: file.filename,
    url: `/uploads/restaurants/${file.filename}`,
  }));

  next();
};

/* ---------------------------------------------------
   CLEANUP FILES IF ERROR OCCURS
--------------------------------------------------- */
const cleanupUploadedFiles = (req, res, next) => {
  res.cleanupFiles = () => {
    if (!req.files) return;

    req.files.forEach((file) => {
      if (fs.existsSync(file.path)) {
        fs.unlinkSync(file.path);
        console.log("🗑 Deleted:", file.path);
      }
    });
  };

  next();
};

module.exports = {
  uploadMultiple,
  uploadSingle,
  processUploadedFiles,
  cleanupUploadedFiles,
};
