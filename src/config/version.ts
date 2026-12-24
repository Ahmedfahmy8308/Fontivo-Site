/**
 * Single Source of Truth (SSOT) for Fontivo Desktop & Fontivo-Fonts Releases.
 *
 * Update this single file when releasing a new Desktop or Fontivo-Fonts version.
 */

export const FONTIVO_VERSION = "1.2.3";
export const FONTIVO_VERSION_TAG = `v${FONTIVO_VERSION}`;
export const FONTIVO_MAJOR_MINOR = FONTIVO_VERSION.split(".")
  .slice(0, 2)
  .join(".");
export const FONTIVO_RELEASE_DATE = "2026-12-24";

export const FONTIVO_GITHUB_REPO = "Ahmedfahmy8308/Fontivo";
export const FONTIVO_FONTS_REPO = "Ahmedfahmy8308/Fontivo-Fonts";

/** Fontivo-Fonts Library Release SSOT */
export const FONTIVO_FONTS_VERSION = "1.0.4";
export const FONTIVO_FONTS_VERSION_TAG = `v${FONTIVO_FONTS_VERSION}`;
export const FONTIVO_FONTS_TOTAL = "11,580";
export const FONTIVO_FONTS_FAMILIES = "4,430";
export const FONTIVO_FONTS_PACKS = 16;
export const FONTIVO_FONTS_SIZE_FORMATTED = "906.23 MB";
export const FONTIVO_FONTS_RELEASE_URL = `https://github.com/${FONTIVO_FONTS_REPO}/releases/tag/${FONTIVO_FONTS_VERSION_TAG}`;

/** Windows Installer Binary */
export const FONTIVO_INSTALLER_FILENAME = "Fontivo-Setup.exe";
export const FONTIVO_INSTALLER_SIZE_BYTES = 5282462;
export const FONTIVO_INSTALLER_SIZE_FORMATTED = "5.04 MB";
export const FONTIVO_INSTALLER_SHA256 =
  "70a377944f211d75136d725819830014e2e719698f64db0cb618b9e8904f6d6d";

export const GITHUB_RELEASES_BASE = `https://github.com/${FONTIVO_GITHUB_REPO}/releases/download/${FONTIVO_VERSION_TAG}`;
export const GITHUB_LATEST_RELEASE_URL = `https://github.com/${FONTIVO_GITHUB_REPO}/releases/latest`;
export const FONTIVO_INSTALLER_DOWNLOAD_URL = `${GITHUB_RELEASES_BASE}/${FONTIVO_INSTALLER_FILENAME}`;

/** macOS & Linux Native Installer */
export const UNIX_INSTALL_CMD = `curl -fsSL https://raw.githubusercontent.com/${FONTIVO_GITHUB_REPO}/main/scripts/install.sh | bash`;
export const UNIX_INSTALL_SCRIPT_URL = `https://github.com/${FONTIVO_GITHUB_REPO}/blob/main/scripts/install.sh`;
