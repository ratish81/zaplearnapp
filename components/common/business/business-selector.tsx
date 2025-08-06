"use client";

import { useState } from "react";
import { Pressable, Text, View } from "react-native";

type BusinessFunction = "HR" | "Finance" | "Sales";

interface BusinessFunctionSelectorProps {
  onSubmit: (selectedFunction: BusinessFunction) => void;
  initialValue?: BusinessFunction;
}

export default function BusinessFunctionSelector({
  onSubmit,
  initialValue = "HR",
}: BusinessFunctionSelectorProps) {
  const [selectedFunction, setSelectedFunction] =
    useState<BusinessFunction>(initialValue);

  const handleSubmit = () => {
    onSubmit(selectedFunction);
  };

  return (
    <View className="w-full">
      <View className="mb-4">
        <Text className="text-2xl font-bold mb-1 dark:text-white">
          Business Function
        </Text>
        <Text className="text-gray-600 dark:text-gray-400">
          User can select one business function
        </Text>
      </View>

      {/* Radio Options */}
      <View className="mb-6 space-y-3">
        <RadioOption
          label="HR"
          selected={selectedFunction === "HR"}
          onSelect={() => setSelectedFunction("HR")}
        />
        <RadioOption
          label="Finance"
          selected={selectedFunction === "Finance"}
          onSelect={() => setSelectedFunction("Finance")}
        />
        <RadioOption
          label="Sales"
          selected={selectedFunction === "Sales"}
          onSelect={() => setSelectedFunction("Sales")}
        />
      </View>

      {/* Submit Button */}
      <Pressable
        className="bg-blue-500 py-4 rounded-full"
        onPress={handleSubmit}
      >
        <Text className="text-white text-center font-semibold text-lg">
          Submit
        </Text>
      </Pressable>
    </View>
  );
}

interface RadioOptionProps {
  label: string;
  selected: boolean;
  onSelect: () => void;
}

function RadioOption({ label, selected, onSelect }: RadioOptionProps) {
  return (
    <Pressable
      className="flex-row items-center my-2 p-4 bg-gray-100 dark:bg-dark rounded-xl"
      onPress={onSelect}
    >
      <View
        className={`h-6 w-6 rounded-full border-2 ${
          selected ? "border-blue-500" : "border-gray-400 dark:border-gray-700"
        } justify-center items-center`}
      >
        {selected && <View className="h-3 w-3 rounded-full bg-blue-500" />}
      </View>
      <Text className="ml-3 font-medium dark:text-white">{label}</Text>
    </Pressable>
  );
}
