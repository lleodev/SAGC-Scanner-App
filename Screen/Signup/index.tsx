import { Entypo, Ionicons, MaterialIcons } from "@expo/vector-icons";
import { useRoute } from "@react-navigation/native";
import { Button } from "components/Button";
import AgentForm from "components/Forms/agent";
import ClientForm from "components/Forms/client";
import EnterpriseForm from "components/Forms/enterprise";
import Header from "components/Header";
import TextBox from "components/Input";
import ThemedView from "components/ThemedView";
import { useDarkMode } from "hooks/useDarkMode";
import React, { useState } from "react";
import { ScrollView, Text, TextInput, TextInputProps, View, ViewProps } from "react-native"
import DropDownPicker from "react-native-dropdown-picker";
import { AccountType } from "Screen/Wellcome/@types";

export default function Signup()
{
    const { params } = useRoute()
    if ((params as { selected: AccountType }).selected == 'client' )
        return (<ClientForm />)
    else if ((params as { selected: AccountType }).selected == 'agent' )
        return (<AgentForm />)
    else if ((params as { selected: AccountType }).selected == 'enterprise' )
        return (<EnterpriseForm />)
}