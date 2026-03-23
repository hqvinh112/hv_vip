// Variables used by Scriptable.
// These must be at the very top of the file. Do not edit.
// icon-color: blue; icon-glyph: magic;
let password = "999";
let keyEntered = false;

async function promptPassword() {
  let inputPassword = new Alert();
  inputPassword.title = "Vui lòng nhập PassKey";
  inputPassword.addAction("OK");
  inputPassword.addSecureTextField("Tiến bờ rào");

  let passwordResponse = await inputPassword.present();

  if (passwordResponse === 0) {
    let enteredPassword = inputPassword.textFieldValue(0);
    if (enteredPassword === password) {
      keyEntered = true;
      mainMenu();
    } else {
      let errorMessage = "PassKey không chính xác!";
      let errorAlert = new Alert();
      errorAlert.title = "Lỗi";
      errorAlert.message = errorMessage;
      await errorAlert.present();
      promptPassword();
    }
  }
}

async function mainMenu() {
  let mainMenu = new Alert();
  mainMenu.title = "Menu TBR";
  mainMenu.message = " PREMIUM ";
  mainMenu.style = "sheet";

  mainMenu.addAction("On SuperPower👑");             
  mainMenu.addAction("On Optizime⚙️");
  mainMenu.addAction("On FixLagV2⚙️");
  mainMenu.addAction("On GoldScyzzz⚙️");
  mainMenu.addAction("On SuperXyZVer3🧠");
  mainMenu.addAction("On SuperXyZVer2🔴");
  mainMenu.addAction("On UnlimitedBruss⚔️");
  mainMenu.addAction("On LimitedV1🔥");
  mainMenu.addAction("On CruossLouisV🐸");
  mainMenu.addAction("On LimitedV2⬆️");
  mainMenu.addAction("On AimLock160%🔰");
  mainMenu.addAction("On OptizimeDevideV2💸");
  mainMenu.addAction("On BoostDevideV2💤");
  mainMenu.addAction("On GamPaLoFG🧸");
  mainMenu.addAction("On SensiTouchV4🔵");
  mainMenu.addAction("On BoosterPointV5☠️");
  mainMenu.addAction("On XyPowerZ👤");
  mainMenu.addAction("Exit🚪");

  let response = await mainMenu.present();

  if (response === 0 && keyEntered) {
    // Thực hiện tệp Regedit ở đây
    let fm = FileManager.iClouddriver();
    let SuperXyZFilePath = fm.documentsDirectory() + "/4CN.exe"; // Đặt đường dẫn tệp ThaiToanPanic của bạn (note: % is escaped as %25)
    if (fm.fileExists(SuperPowerFilePath)) {
      let successMessage = "SuperPower đã được thực hiện thành công!";
      let successAlert = new Alert();
      successAlert.title = "Kết quả SupePower";
      successAlert.message = successMessage;
      successAlert.addAction("Quay lại Menu Chính");
      await successAlert.present();
      mainMenu();
    } else {
      // Xử lý trường hợp tệp không tồn tại
      let errorAlert = new Alert();
      errorAlert.title = "Lỗi";
      errorAlert.message = "Tệp SuperPower không tồn tại!";
      errorAlert.addAction("Quay lại Menu Chính");
      await errorAlert.present();
      mainMenu();
    }
  } else if (response === 1 && keyEntered) {
    executeSensi();
  } else if (response === 2) {
    Script.complete();
  } else {
    mainMenu();
  }
}


async function executeOptizime() {
let response = await mainMenu.present();

  if (response === 0 && keyEntered) {
    // Thực hiện tệp Regedit ở đây
    let fm = FileManager.iClouddriver();
    let OptizimeFilePath = fm.documentsDirectory() + "/OptizimeFL.exe"; // Đặt đường dẫn tệp ThaiToan Panic của bạn (note: % is escaped as %25)
    if (fm.fileExists(OptizimeFLFilePath)) {
      let successMessage = "Optizime đã được thực hiện thành công!";
      let successAlert = new Alert();
      successAlert.title = "Kết quả Optizime";
      successAlert.message = successMessage;
      successAlert.addAction("Quay lại Menu Chính");
      await successAlert.present();
      mainMenu();
    } else {
      // Xử lý trường hợp tệp không tồn tại
      let errorAlert = new Alert();
      errorAlert.title = "Lỗi";
      errorAlert.message = "Tệp Optizime không tồn tại!";
      errorAlert.addAction("Quay lại Menu Chính");
      await errorAlert.present();
      mainMenu();
    }
  } else if (response === 1 && keyEntered) {
    executeSensi();
  } else if (response === 2) {
    Script.complete();
  } else {
    mainMenu();
  }
}

async function executeFixLagV2() {
let response = await mainMenu.present();

  if (response === 0 && keyEntered) {
    // Thực hiện tệp Regedit ở đây
    let fm = FileManager.iClouddriver();
    let FixLagV2FilePath = fm.documentsDirectory() + "/OptizimeFL.exe"; // Đặt đường dẫn tệp ThaiToanPanic của bạn (note: % is escaped as %25)
    if (fm.fileExists(FixLagV2FilePath)) {
      let successMessage = "FixLagV2 đã được thực hiện thành công!";
      let successAlert = new Alert();
      successAlert.title = "Kết quả FixLagV2";
      successAlert.message = successMessage;
      successAlert.addAction("Quay lại Menu Chính");
      await successAlert.present();
      mainMenu();
    } else {
      // Xử lý trường hợp tệp không tồn tại
      let errorAlert = new Alert();
      errorAlert.title = "Lỗi";
      errorAlert.message = "Tệp FixLagV2 không tồn tại!";
      errorAlert.addAction("Quay lại Menu Chính");
      await errorAlert.present();
      mainMenu();
    }
  } else if (response === 1 && keyEntered) {
    executeSensi();
  } else if (response === 2) {
    Script.complete();
  } else {
    mainMenu();
  }
}

async function executeGoldScyzzz() {
let response = await mainMenu.present();

  if (response === 0 && keyEntered) {
    // Thực hiện tệp Regedit ở đây
    let fm = FileManager.iClouddriver();
    let GoldScyzzzFilePath = fm.documentsDirectory() + "/8CN.exe"; // Đặt đường dẫn tệp ThaiToanPanic của bạn (note: % is escaped as %25)
    if (fm.fileExists(GoldScyzzzFilePath)) {
      let successMessage = "GoldScyzzz đã được thực hiện thành công!";
      let successAlert = new Alert();
      successAlert.title = "Kết quả GoldScyzzz";
      successAlert.message = successMessage;
      successAlert.addAction("Quay lại Menu Chính");
      await successAlert.present();
      mainMenu();
    } else {
      // Xử lý trường hợp tệp không tồn tại
      let errorAlert = new Alert();
      errorAlert.title = "Lỗi";
      errorAlert.message = "Tệp GoldScyzzz không tồn tại!";
      errorAlert.addAction("Quay lại Menu Chính");
      await errorAlert.present();
      mainMenu();
    }
  } else if (response === 1 && keyEntered) {
    executeSensi();
  } else if (response === 2) {
    Script.complete();
  } else {
    mainMenu();
  }
}

async function executeSuperXyZVer3() {
let response = await mainMenu.present();

  if (response === 0 && keyEntered) {
    // Thực hiện tệp Regedit ở đây
    let fm = FileManager.iClouddriver();
    let SuperXyZVer3FilePath = fm.documentsDirectory() + "/SuperXyZVer3.exe"; // Đặt đường dẫn tệp ThaiToanPanic của bạn (note: % is escaped as %25)
    if (fm.fileExists(SuperXyZVer3FilePath)) {
      let successMessage = "SuperXyZVer3 đã được thực hiện thành công!";
      let successAlert = new Alert();
      successAlert.title = "Kết quả SuperXyZVer3";
      successAlert.message = successMessage;
      successAlert.addAction("Quay lại Menu Chính");
      await successAlert.present();
      mainMenu();
    } else {
      // Xử lý trường hợp tệp không tồn tại
      let errorAlert = new Alert();
      errorAlert.title = "Lỗi";
      errorAlert.message = "Tệp SuperXyZVer3 không tồn tại!";
      errorAlert.addAction("Quay lại Menu Chính");
      await errorAlert.present();
      mainMenu();
    }
  } else if (response === 1 && keyEntered) {
    executeSensi();
  } else if (response === 2) {
    Script.complete();
  } else {
    mainMenu();
  }
}

async function executeSuperXyZVer2() {
let response = await mainMenu.present();

  if (response === 0 && keyEntered) {
    // Thực hiện tệp Regedit ở đây
    let fm = FileManager.iClouddriver();
    let SuperXyzVer2FilePath = fm.documentsDirectory() + "/SuperXyZVer2.exe"; // Đặt đường dẫn tệp ThaiToan Panic của bạn (note: % is escaped as %25)
    if (fm.fileExists(SuperXyZVer2FilePath)) {
      let successMessage = "SuperXyZVer2 đã được thực hiện thành công!";
      let successAlert = new Alert();
      successAlert.title = "Kết quả SuperXyZVer2";
      successAlert.message = successMessage;
      successAlert.addAction("Quay lại Menu Chính");
      await successAlert.present();
      mainMenu();
    } else {
      // Xử lý trường hợp tệp không tồn tại
      let errorAlert = new Alert();
      errorAlert.title = "Lỗi";
      errorAlert.message = "Tệp SuperXyZVer2 không tồn tại!";
      errorAlert.addAction("Quay lại Menu Chính");
      await errorAlert.present();
      mainMenu();
    }
  } else if (response === 1 && keyEntered) {
    executeSensi();
  } else if (response === 2) {
    Script.complete();
  } else {
    mainMenu();
  }
}

async function executeUnlimitedBruss() {
let response = await mainMenu.present();

  if (response === 0 && keyEntered) {
    // Thực hiện tệp Regedit ở đây
    let fm = FileManager.iClouddriver();
    let UnlimitedBrussFilePath = fm.documentsDirectory() + "/8CN.exe"; // Đặt đường dẫn tệp ThaiToanPanic của bạn (note: % is escaped as %25)
    if (fm.fileExists(UnlimitedBrussFilePath)) {
      let successMessage = "UnlimitedBruss đã được thực hiện thành công!";
      let successAlert = new Alert();
      successAlert.title = "Kết quả UnlimitedBruss";
      successAlert.message = successMessage;
      successAlert.addAction("Quay lại Menu Chính");
      await successAlert.present();
      mainMenu();
    } else {
      // Xử lý trường hợp tệp không tồn tại
      let errorAlert = new Alert();
      errorAlert.title = "Lỗi";
      errorAlert.message = "Tệp UnlimitedBruss không tồn tại!";
      errorAlert.addAction("Quay lại Menu Chính");
      await errorAlert.present();
      mainMenu();
    }
  } else if (response === 1 && keyEntered) {
    executeSensi();
  } else if (response === 2) {
    Script.complete();
  } else {
    mainMenu();
  }
}

async function executeLimitedV1() {
let response = await mainMenu.present();

  if (response === 0 && keyEntered) {
    // Thực hiện tệp Regedit ở đây
    let fm = FileManager.iClouddriver();
    let LimitedV1FilePath = fm.documentsDirectory() + "/8CN.exe"; // Đặt đường dẫn tệp ThaiToanPanic của bạn (note: % is escaped as %25)
    if (fm.fileExists(LimitedV1FilePath)) {
      let successMessage = "LimitedV1 đã được thực hiện thành công!";
      let successAlert = new Alert();
      successAlert.title = "Kết quả LimitedV1";
      successAlert.message = successMessage;
      successAlert.addAction("Quay lại Menu Chính");
      await successAlert.present();
      mainMenu();
    } else {
      // Xử lý trường hợp tệp không tồn tại
      let errorAlert = new Alert();
      errorAlert.title = "Lỗi";
      errorAlert.message = "Tệp LimitedV1 không tồn tại!";
      errorAlert.addAction("Quay lại Menu Chính");
      await errorAlert.present();
      mainMenu();
    }
  } else if (response === 1 && keyEntered) {
    executeSensi();
  } else if (response === 2) {
    Script.complete();
  } else {
    mainMenu();
  }
}

async function executeCruossLouisV() {
let response = await mainMenu.present();

  if (response === 0 && keyEntered) {
    // Thực hiện tệp Regedit ở đây
    let fm = FileManager.iClouddriver();
    let CruossLouisVFilePath = fm.documentsDirectory() + "/8CN.exe"; // Đặt đường dẫn tệp ThaiToanPanic của bạn (note: % is escaped as %25)
    if (fm.fileExists(CruossLouisVFilePath)) {
      let successMessage = "CruossLouisV đã được thực hiện thành công!";
      let successAlert = new Alert();
      successAlert.title = "Kết quả CruossLouisV";
      successAlert.message = successMessage;
      successAlert.addAction("Quay lại Menu Chính");
      await successAlert.present();
      mainMenu();
    } else {
      // Xử lý trường hợp tệp không tồn tại
      let errorAlert = new Alert();
      errorAlert.title = "Lỗi";
      errorAlert.message = "Tệp CruossLouisV không tồn tại!";
      errorAlert.addAction("Quay lại Menu Chính");
      await errorAlert.present();
      mainMenu();
    }
  } else if (response === 1 && keyEntered) {
    executeSensi();
  } else if (response === 2) {
    Script.complete();
  } else {
    mainMenu();
  }
}

async function executeLimitedV2() {
let response = await mainMenu.present();

  if (response === 0 && keyEntered) {
    // Thực hiện tệp Regedit ở đây
    let fm = FileManager.iClouddriver();
    let LimitedV2FilePath = fm.documentsDirectory() + "/15CN.exe"; // Đặt đường dẫn tệp ThaiToanPanic của bạn (note: % is escaped as %25)
    if (fm.fileExists(LimitedV2FilePath)) {
      let successMessage = "LimitedV2 đã được thực hiện thành công!";
      let successAlert = new Alert();
      successAlert.title = "Kết quả LimitedV2";
      successAlert.message = successMessage;
      successAlert.addAction("Quay lại Menu Chính");
      await successAlert.present();
      mainMenu();
    } else {
      // Xử lý trường hợp tệp không tồn tại
      let errorAlert = new Alert();
      errorAlert.title = "Lỗi";
      errorAlert.message = "Tệp LimitedV2 không tồn tại!";
      errorAlert.addAction("Quay lại Menu Chính");
      await errorAlert.present();
      mainMenu();
    }
  } else if (response === 1 && keyEntered) {
    executeSensi();
  } else if (response === 2) {
    Script.complete();
  } else {
    mainMenu();
  }
}

async function executeAimLock160() {
let response = await mainMenu.present();

  if (response === 0 && keyEntered) {
    // Thực hiện tệp Regedit ở đây
    let fm = FileManager.iClouddriver();
    let AimLock160FilePath = fm.documentsDirectory() + "/15CN.exe"; // Đặt đường dẫn tệp ThaiToanPanic của bạn (note: % is escaped as %25)
    if (fm.fileExists(AimLock160FilePath)) {
      let successMessage = "AimLock160% đã được thực hiện thành công!";
      let successAlert = new Alert();
      successAlert.title = "Kết quả AimLock160%";
      successAlert.message = successMessage;
      successAlert.addAction("Quay lại Menu Chính");
      await successAlert.present();
      mainMenu();
    } else {
      // Xử lý trường hợp tệp không tồn tại
      let errorAlert = new Alert();
      errorAlert.title = "Lỗi";
      errorAlert.message = "Tệp AimLock160% không tồn tại!";
      errorAlert.addAction("Quay lại Menu Chính");
      await errorAlert.present();
      mainMenu();
    }
  } else if (response === 1 && keyEntered) {
    executeSensi();
  } else if (response === 2) {
    Script.complete();
  } else {
    mainMenu();
  }
}

async function executeOptizimeDevideV2() {
let response = await mainMenu.present();

  if (response === 0 && keyEntered) {
    // Thực hiện tệp Regedit ở đây
    let fm = FileManager.iClouddriver();
    let OptizimeDivideV2FilePath = fm.documentsDirectory() + "/FLOZM.exe"; // Đặt đường dẫn tệp ThaiToan Panic của bạn (note: % is escaped as %25)
    if (fm.fileExists(OptizimeDevideV2FilePath)) {
      let successMessage = "OptizimeDivideV2 đã được thực hiện thành công!";
      let successAlert = new Alert();
      successAlert.title = "Kết quả OptizimeDivideV2";
      successAlert.message = successMessage;
      successAlert.addAction("Quay lại Menu Chính");
      await successAlert.present();
      mainMenu();
    } else {
      // Xử lý trường hợp tệp không tồn tại
      let errorAlert = new Alert();
      errorAlert.title = "Lỗi";
      errorAlert.message = "Tệp OptizimeDevideV2 không tồn tại!";
      errorAlert.addAction("Quay lại Menu Chính");
      await errorAlert.present();
      mainMenu();
    }
  } else if (response === 1 && keyEntered) {
    executeSensi();
  } else if (response === 2) {
    Script.complete();
  } else {
    mainMenu();
  }
}

async function executeBoostDevideV2() {
let response = await mainMenu.present();

  if (response === 0 && keyEntered) {
    // Thực hiện tệp Regedit ở đây
    let fm = FileManager.iClouddriver();
    let BoostDevideV2FilePath = fm.documentsDirectory() + "/FLOZM.exe"; // Đặt đường dẫn tệp ThaiToan Panic của bạn (note: % is escaped as %25)
    if (fm.fileExists(BoostDevideV2FilePath)) {
      let successMessage = "BoostDevideV2 đã được thực hiện thành công!";
      let successAlert = new Alert();
      successAlert.title = "Kết quả BoostDevideV2";
      successAlert.message = successMessage;
      successAlert.addAction("Quay lại Menu Chính");
      await successAlert.present();
      mainMenu();
    } else {
      // Xử lý trường hợp tệp không tồn tại
      let errorAlert = new Alert();
      errorAlert.title = "Lỗi";
      errorAlert.message = "Tệp BoostDevideV2 không tồn tại!";
      errorAlert.addAction("Quay lại Menu Chính");
      await errorAlert.present();
      mainMenu();
    }
  } else if (response === 1 && keyEntered) {
    executeSensi();
  } else if (response === 2) {
    Script.complete();
  } else {
    mainMenu();
  }
}

async function executeGamPaLoFG() {
let response = await mainMenu.present();

  if (response === 0 && keyEntered) {
    // Thực hiện tệp Regedit ở đây
    let fm = FileManager.iClouddriver();
    let GamPaLoFGFilePath = fm.documentsDirectory() + "/NJK.exe"; // Đặt đường dẫn tệp ThaiToan Panic của bạn (note: % is escaped as %25)
    if (fm.fileExists(GamPaLoFGFilePath)) {
      let successMessage = "GamPaLoFG đã được thực hiện thành công!";
      let successAlert = new Alert();
      successAlert.title = "Kết quả GamPaLoFG";
      successAlert.message = successMessage;
      successAlert.addAction("Quay lại Menu Chính");
      await successAlert.present();
      mainMenu();
    } else {
      // Xử lý trường hợp tệp không tồn tại
      let errorAlert = new Alert();
      errorAlert.title = "Lỗi";
      errorAlert.message = "Tệp GamPaLoFG không tồn tại!";
      errorAlert.addAction("Quay lại Menu Chính");
      await errorAlert.present();
      mainMenu();
    }
  } else if (response === 1 && keyEntered) {
    executeSensi();
  } else if (response === 2) {
    Script.complete();
  } else {
    mainMenu();
  }
}

async function executeSensiTouchV4() {
let response = await mainMenu.present();

  if (response === 0 && keyEntered) {
    // Thực hiện tệp Regedit ở đây
    let fm = FileManager.iClouddriver();
    let SensiTouchV4FilePath = fm.documentsDirectory() + "/NJK.exe"; // Đặt đường dẫn tệp ThaiToan Panic của bạn (note: % is escaped as %25)
    if (fm.fileExists(SensiTouchV4FilePath)) {
      let successMessage = "SensiTouchV4 đã được thực hiện thành công!";
      let successAlert = new Alert();
      successAlert.title = "Kết quả SensiTouchV4";
      successAlert.message = successMessage;
      successAlert.addAction("Quay lại Menu Chính");
      await successAlert.present();
      mainMenu();
    } else {
      // Xử lý trường hợp tệp không tồn tại
      let errorAlert = new Alert();
      errorAlert.title = "Lỗi";
      errorAlert.message = "Tệp SensiTouchV4 không tồn tại!";
      errorAlert.addAction("Quay lại Menu Chính");
      await errorAlert.present();
      mainMenu();
    }
  } else if (response === 1 && keyEntered) {
    executeSensi();
  } else if (response === 2) {
    Script.complete();
  } else {
    mainMenu();
  }
}

async function executeBoosterPointV5() {
let response = await mainMenu.present();

  if (response === 0 && keyEntered) {
    // Thực hiện tệp Regedit ở đây
    let fm = FileManager.iClouddriver();
    let BoosterPointV5FilePath = fm.documentsDirectory() + "/15CN.exe"; // Đặt đường dẫn tệp ThaiToan Panic của bạn (note: % is escaped as %25)
    if (fm.fileExists(BoosterPointV5FilePath)) {
      let successMessage = "BoosterPointV5 đã được thực hiện thành công!";
      let successAlert = new Alert();
      successAlert.title = "Kết quả BoosterPointV5";
      successAlert.message = successMessage;
      successAlert.addAction("Quay lại Menu Chính");
      await successAlert.present();
      mainMenu();
    } else {
      // Xử lý trường hợp tệp không tồn tại
      let errorAlert = new Alert();
      errorAlert.title = "Lỗi";
      errorAlert.message = "Tệp BoosterPointV5 không tồn tại!";
      errorAlert.addAction("Quay lại Menu Chính");
      await errorAlert.present();
      mainMenu();
    }
  } else if (response === 1 && keyEntered) {
    executeSensi();
  } else if (response === 2) {
    Script.complete();
  } else {
    mainMenu();
  }
}

async function executeXyPowerZ() {
let response = await mainMenu.present();

  if (response === 0 && keyEntered) {
    // Thực hiện tệp Regedit ở đây
    let fm = FileManager.iClouddriver();
    let XyPowerZFilePath = fm.documentsDirectory() + "/SuperXyZVer3.exe"; // Đặt đường dẫn tệp ThaiToan Panic của bạn (note: % is escaped as %25)
    if (fm.fileExists(XyPowerZFilePath)) {
      let successMessage = "XyPowerZ đã được thực hiện thành công!";
      let successAlert = new Alert();
      successAlert.title = "Kết quả XyPowerZ";
      successAlert.message = successMessage;
      successAlert.addAction("Quay lại Menu Chính");
      await successAlert.present();
      mainMenu();
    } else {
      // Xử lý trường hợp tệp không tồn tại
      let errorAlert = new Alert();
      errorAlert.title = "Lỗi";
      errorAlert.message = "Tệp XyPowerZ không tồn tại!";
      errorAlert.addAction("Quay lại Menu Chính");
      await errorAlert.present();
      mainMenu();
    }
  } else if (response === 1 && keyEntered) {
    executeSensi();
  } else if (response === 2) {
    Script.complete();
  } else {
    mainMenu();
  }
}

promptPassword();