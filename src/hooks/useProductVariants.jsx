import { useCallback, useState } from "react";

const useProductVariants = ({ proVariants }) => {
  const [selectedOptions, setSelectedOptions] = useState(null);
  const [validOptions, setValidOptions] = useState({});

  const getValidOptions = useCallback(
    (activeFilterAttribute) => {
      if (!proVariants?.variants || !activeFilterAttribute) return;

      const filterKey = Object.keys(activeFilterAttribute)[0];
      if (!filterKey) return;

      const applicableVariants = proVariants.variants.filter(
        (variant) => variant.attributes?.[filterKey],
      );

      const matchedVariantAttributes = applicableVariants
        .filter(
          (variant) =>
            variant.attributes[filterKey] === activeFilterAttribute[filterKey],
        )
        .map((variant) => variant.attributes);

      const availableOptionsByAttribute = matchedVariantAttributes.reduce(
        (groupedOptions, currentAttributes) => {
          Object.entries(currentAttributes).forEach(([key, value]) => {
            if (key !== filterKey) {
              if (!groupedOptions[key]) {
                groupedOptions[key] = [];
              }
              if (!groupedOptions[key].includes(value)) {
                groupedOptions[key].push(value);
              }
            }
          });
          return groupedOptions;
        },
        {},
      );

      setValidOptions((prev) => {
        const isSame = JSON.stringify(prev) === JSON.stringify(availableOptionsByAttribute);
        return isSame ? prev : availableOptionsByAttribute;
      });
    },
    [proVariants],
  );

  const getDefaultOptions = useCallback(() => {
    if (!proVariants?.options?.length) return;

    const options = {};
    proVariants.options.forEach((op) => {
      if (!op.values?.length) return;
      options[op.key] = op.key === "color" ? op.values[0].label : op.values[0];
    });

    const firstAttribute = Object.keys(options)[0];
    if (firstAttribute) {
      getValidOptions({ [firstAttribute]: options[firstAttribute] });
    }

    setSelectedOptions((prev) => {
      const isSame = JSON.stringify(prev) === JSON.stringify(options);
      return isSame ? prev : options;
    });
  }, [proVariants, getValidOptions]);

  const getSelectedVariants = useCallback(() => {
    if (!proVariants?.variants || !selectedOptions) return null;

    const variant = proVariants.variants.find((varia) =>
      Object.entries(varia.attributes).every(
        ([key, value]) => selectedOptions[key] === value,
      ),
    );

    return variant || null;
  }, [proVariants, selectedOptions]);

  const updateValidOptions = useCallback(
    (newOptions) => {
      if (!selectedOptions || !newOptions) return;

      const foundEntry = Object.entries(newOptions).find(
        ([key]) => selectedOptions[key] !== newOptions[key],
      );

      if (!foundEntry) return;

      getValidOptions({ [foundEntry[0]]: foundEntry[1] });
    },
    [selectedOptions, getValidOptions],
  );

  return {
    selectedOptions,
    setSelectedOptions,
    getDefaultOptions,
    getSelectedVariants,
    validOptions,
    updateValidOptions,
  };
};

export default useProductVariants;