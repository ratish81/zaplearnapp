import CertificateCard from "@/components/common/certificates/certificate-card";
import GoBack from "@/components/common/layout/go-back";
import { getCertificates } from "@/state/certificates/certificate.slice";

import React, { useEffect } from "react";
import { ActivityIndicator, ScrollView, Text, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";

export default function Details() {
  const { isLoading, error, success, certificates } = useSelector(
    (state: any) => state.certificates
  );

  const dispatch = useDispatch();

  useEffect(() => {
    // @ts-ignore
    dispatch(getCertificates());
  }, [dispatch]);

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      className="flex-1 bg-white dark:bg-black px-4"
    >
      {isLoading ? (
        <View className="flex-1 h-[80vh] items-center justify-center">
          <ActivityIndicator size="large" color="#007AFF" />
        </View>
      ) : (
        <View>
          <GoBack title="Certificates" />
          <View>
            {certificates.length === 0 ? (
              <View className="flex-1 items-center justify-center">
                <Text className="text-gray-500 text-center text-lg">
                  No certificates found
                </Text>
              </View>
            ) : (
              certificates?.map((certificate: any) => (
                <View key={certificate.certificate_id}>
                  <CertificateCard
                    certificate_id={certificate.certificate_id}
                    certificate_title={certificate.certificate_title}
                    certificate_content={certificate.certificate_content}
                    awarded_date={certificate.awarded_date}
                    view_link={certificate.view_link}
                    certificate_image={certificate.certificate_image}
                    course_title={certificate.course_title}
                    course_thumbnail={certificate.course_thumbnail}
                  />
                </View>
              ))
            )}
          </View>
        </View>
      )}
    </ScrollView>
  );
}
