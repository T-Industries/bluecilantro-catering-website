// Admin roles, shared by the API and the admin panel.
//
//  super        Super admin: everything, including archiving/restoring restaurants, a
//               restaurant's web address, visibility and display order, and admin users.
//  bluecilantro BlueCilantro admin: all orders and all restaurants' menus and details, and can
//               create restaurants; cannot change web address/visibility/order, archive or
//               restore restaurants, or manage admin users.
//  restaurant   Restaurant admin: only their own restaurant's orders, menu and details.
export const ROLES = ['super', 'bluecilantro', 'restaurant']

export const ROLE_LABELS = {
  super: 'Super admin',
  bluecilantro: 'BlueCilantro admin',
  restaurant: 'Restaurant admin',
}

export const isSuper = (user) => user?.role === 'super'
// Super admins and BlueCilantro admins work across all restaurants.
export const isGroupAdmin = (user) => user?.role === 'super' || user?.role === 'bluecilantro'
