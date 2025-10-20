import { Roles } from 'meteor/alanning:roles'
import fs from 'fs'
import path from 'path'

export const ActionUpsertPermission = async () => {
  const filePath = path.resolve(process.cwd(), 'private/seeds/permissions.json')
  const permissions = JSON.parse(fs.readFileSync(filePath, 'utf8'))

  const createRole = async function (permission: string) {
    try {
      await Roles.createRoleAsync(permission)
    } catch (error) {}
  }

  const removeRole = async function (role: string) {
    try {
      await Roles.deleteRoleAsync(role)
    } catch (error) {}
  }

  const createPermissionWithChildren = async function (mainRole: string, roleObject: any) {
    await createRole(mainRole)
    const childrenRoles = Object.keys(roleObject)
    if (childrenRoles.length > 0) {
      for (const childRole of childrenRoles) {
        await createPermissionWithChildren(childRole, roleObject[childRole])
      }
      await Roles.addRolesToParentAsync(childrenRoles, mainRole)
    }
  }

  const mainPermissions = Object.keys(permissions)

  for (const permission of mainPermissions) {
    await createPermissionWithChildren(permission, permissions[permission])
  }
}
