import { name as appName, version } from "../../package.json"

export const appNameVer = `${appName.substring(0, 1).toUpperCase()}${appName.substring(1, 3)}${appName.substring(3, 4).toUpperCase()}${appName.substring(4, 6)} ${version}`
