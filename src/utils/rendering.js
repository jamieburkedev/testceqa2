const calculateRole = (auth) => {
  if (auth) {
    if (auth.isSuperUser === true) {
      return 'superUser';
    }

    if (auth.isAgencyAdmin === true) {
      return 'agencyAdmin';
    }
  }

  return 'user';
};

const showComponent = (name, rules, role, documentTypes) => {
  const component = rules.component.find((x) => x.name === name);
  let shouldRender = false;

  if (component !== undefined) {
    if (role === 'superUser') {
      shouldRender = true;
    } else {
      const foundRole = component.permissions.find((x) => x.role === role);
      if (foundRole) {
        if (foundRole.display) {
          if (documentTypes && documentTypes.length > 0) {
            if (documentTypes && component.documentTypes) {
              documentTypes.forEach((type) => {
                if (component.documentTypes.find((x) => x === type)) {
                  shouldRender = true;
                }
              });
            }
          } else {
            shouldRender = true;
          }
        }
      }
    }
  }

  return shouldRender;
};

const disableComponent = (name, rules, role) => {
  const component = rules.component.find((x) => x.name === name);
  if (component !== undefined) {
    const foundRole = component.permissions.find((x) => x.role === role);
    if (foundRole && foundRole.disabled) {
      return true;
    }

    return false;
  }

  return false;
};

export { calculateRole, showComponent, disableComponent };
