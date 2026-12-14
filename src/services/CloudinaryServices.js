const CLOUD_NAME = "dsqaber42";
const UPLOAD_PRESET = "product-images";

export const uploadImageToCloudinary = (file, onProgress) => {
  return new Promise((resolve, reject) => {
    const formData = new FormData();

    formData.append("file", file);
    formData.append("upload_preset", UPLOAD_PRESET);

    const xhr = new XMLHttpRequest();

    xhr.open(
      "POST",
      `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
    );

    xhr.upload.onprogress = (e) => {
      if (e.lengthComputable && onProgress) {
        const percent = Math.round((e.loaded / e.total) * 100);
        onProgress(percent);
      }
    };

    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        const data = JSON.parse(xhr.responseText);
        resolve(data.secure_url);
      } else {
        reject(new Error("Faild to upload image to cloudinary"));
      }
    };

    xhr.onerror = () => reject(new Error("Network error during upload"));

    xhr.send(formData);
  });
};

export const uploadMaltiIMageToCloudinary = async (files) => {
  return await Promise.all(files.map((file) => uploadImageToCloudinary(file)));
};

export function optimizeCloudinaryUrl(url, width = 800) {
  if (!url || !url.includes("/image/upload/")) {
    return url;
  }

  // لو الرابط فيه تحويلات بالفعل بعد /upload/، ما نكررهاش بشكل عشوائي
  const [prefix, rest] = url.split("/image/upload/");
  if (!rest) return url;

  // لو أول جزء بعد /image/upload/ مش v<رقم> ومش اسم ملف مباشر، غالبًا فيه params
  const firstSegment = rest.split("/")[0];
  const hasExistingParams =
    firstSegment && !/^v\d+$/.test(firstSegment) && !firstSegment.includes(".");

  if (hasExistingParams) {
    return url;
  }

  return `${prefix}/image/upload/f_auto,q_auto,w_${width}/${rest}`;
}
