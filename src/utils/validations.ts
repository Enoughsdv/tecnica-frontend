export interface ValidationError {
  field: string;
  message: string;
}

export interface ValidationResult {
  isValid: boolean;
  errors: ValidationError[];
}

export const validateProduct = (product: {
  name?: string;
  description?: string;
  price?: number | string;
  stock?: number | string;
  category_id?: number | string;
}): ValidationResult => {
  const errors: ValidationError[] = [];

  // Validate name
  if (!product.name || product.name.trim() === '') {
    errors.push({
      field: 'name',
      message: 'Name is required',
    });
  } else if (product.name.length < 3) {
    errors.push({
      field: 'name',
      message: 'Name must be at least 3 characters',
    });
  } else if (product.name.length > 100) {
    errors.push({
      field: 'name',
      message: 'Name must not exceed 100 characters',
    });
  }

  // Validate description
  if (!product.description || product.description.trim() === '') {
    errors.push({
      field: 'description',
      message: 'Description is required',
    });
  } else if (product.description.length < 10) {
    errors.push({
      field: 'description',
      message: 'Description must be at least 10 characters',
    });
  }

  // Validate price
  if (product.price === undefined || product.price === '') {
    errors.push({
      field: 'price',
      message: 'Price is required',
    });
  } else {
    const priceNum = Number(product.price);
    if (isNaN(priceNum)) {
      errors.push({
        field: 'price',
        message: 'Price must be a valid number',
      });
    } else if (priceNum <= 0) {
      errors.push({
        field: 'price',
        message: 'Price must be greater than 0',
      });
    } else if (priceNum > 999999.99) {
      errors.push({
        field: 'price',
        message: 'Price is too high',
      });
    }
  }

  // Validate stock
  if (product.stock === undefined || product.stock === '') {
    errors.push({
      field: 'stock',
      message: 'Stock is required',
    });
  } else {
    const stockNum = Number(product.stock);
    if (isNaN(stockNum)) {
      errors.push({
        field: 'stock',
        message: 'Stock must be a valid number',
      });
    } else if (stockNum < 0) {
      errors.push({
        field: 'stock',
        message: 'Stock cannot be negative',
      });
    } else if (!Number.isInteger(stockNum)) {
      errors.push({
        field: 'stock',
        message: 'Stock must be a whole number',
      });
    } else if (stockNum > 999999) {
      errors.push({
        field: 'stock',
        message: 'Stock is too high',
      });
    }
  }

  // Validate category_id
  if (product.category_id === undefined || product.category_id === '') {
    errors.push({
      field: 'category_id',
      message: 'Category is required',
    });
  } else {
    const categoryNum = Number(product.category_id);
    if (isNaN(categoryNum) || categoryNum <= 0) {
      errors.push({
        field: 'category_id',
        message: 'Category must be a valid selection',
      });
    }
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};

// Category validation
export const validateCategory = (category: {
  name?: string;
}): ValidationResult => {
  const errors: ValidationError[] = [];

  // Validate name
  if (!category.name || category.name.trim() === '') {
    errors.push({
      field: 'name',
      message: 'Category name is required',
    });
  } else if (category.name.length < 2) {
    errors.push({
      field: 'name',
      message: 'Category name must be at least 2 characters',
    });
  } else if (category.name.length > 50) {
    errors.push({
      field: 'name',
      message: 'Category name must not exceed 50 characters',
    });
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};

export const getErrorMessage = (errors: ValidationError[], field: string): string => {
  const error = errors.find((e) => e.field === field);
  return error ? error.message : '';
};
